const DEFAULT_BASE_URL = "https://sandbox.safaricom.co.ke";

function getMpesaBaseUrl() {
  if (process.env.MPESA_BASE_URL) {
    return process.env.MPESA_BASE_URL;
  }

  return process.env.MPESA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : DEFAULT_BASE_URL;
}

export function normalizeMpesaPhone(phoneNumber) {
  const digits = String(phoneNumber || "").replace(/\D/g, "");

  if (digits.startsWith("254") && digits.length === 12) {
    return digits;
  }

  if (digits.startsWith("0") && digits.length === 10) {
    return `254${digits.slice(1)}`;
  }

  throw new Error("M-Pesa phone number must be a valid Kenyan mobile number.");
}

function getTimestamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

function hasDarajaCredentials() {
  return Boolean(
    process.env.MPESA_CONSUMER_KEY &&
      process.env.MPESA_CONSUMER_SECRET &&
      process.env.MPESA_SHORTCODE &&
      process.env.MPESA_PASSKEY &&
      process.env.MPESA_CALLBACK_URL
  );
}

async function getAccessToken() {
  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString("base64");

  const response = await fetch(
    `${getMpesaBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`,
    {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Unable to authenticate with M-Pesa Daraja.");
  }

  const data = await response.json();
  return data.access_token;
}

export async function initiateStkPush({ booking, amount, phoneNumber }) {
  const normalizedPhone = normalizeMpesaPhone(phoneNumber);

  if (!hasDarajaCredentials()) {
    return {
      mock: true,
      status: "success",
      merchantRequestId: `MOCK-MERCHANT-${Date.now()}`,
      checkoutRequestId: `MOCK-CHECKOUT-${Date.now()}`,
      customerMessage: `Mock STK push accepted for ${normalizedPhone}.`,
      normalizedPhone,
    };
  }

  const timestamp = getTimestamp();
  const password = Buffer.from(
    `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
  ).toString("base64");
  const accessToken = await getAccessToken();

  const response = await fetch(`${getMpesaBaseUrl()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      BusinessShortCode: process.env.MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(Number(amount)),
      PartyA: normalizedPhone,
      PartyB: process.env.MPESA_SHORTCODE,
      PhoneNumber: normalizedPhone,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: `BOOKING-${booking.id}`,
      TransactionDesc: `Lake Naivasha Resort booking ${booking.id}`,
    }),
  });

  const data = await response.json();

  if (!response.ok || data.ResponseCode !== "0") {
    throw new Error(data.errorMessage || data.ResponseDescription || "STK push request failed.");
  }

  return {
    mock: false,
    status: "pending",
    merchantRequestId: data.MerchantRequestID,
    checkoutRequestId: data.CheckoutRequestID,
    customerMessage: data.CustomerMessage,
    responseDescription: data.ResponseDescription,
    normalizedPhone,
  };
}
