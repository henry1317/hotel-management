# Lake Naivasha Resort Hotel Management System

Full-stack hotel management system scaffold for Lake Naivasha Resort.

## Current scope

The first implementation pass focuses on the guest room booking flow:

- room catalog with images, pricing, and descriptions
- room filtering by date, room type, and price
- availability API and calendar view
- multi-step booking form
- booking creation API
- guest payment page after reservation creation
- mock-ready payment endpoint
- confirmation page that reloads from the API
- PDF invoice generation endpoint
- booking confirmation email service scaffold

The current build also includes a working first-pass admin portal:

- JWT-based admin login
- dashboard metrics for bookings, occupancy, revenue, and daily movements
- reservation search and filtering
- reservation editing and cancellation
- walk-in or manual booking creation
- room status management
- check-in and check-out actions

## Project structure

```text
hotel-management/
├── frontend/
├── backend/
└── README.md
```

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

## Backend setup

```bash
cd backend
npm install
npm run dev
```

## Environment variables

Create `backend/.env` as needed:

```env
PORT=4000
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/hotel_management
JWT_SECRET=replace-me
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
MAIL_FROM=reservations@lakenaivasharesort.com
STRIPE_SECRET_KEY=
PAYPAL_CLIENT_ID=
PAYPAL_CLIENT_SECRET=
MPESA_ENV=sandbox
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_CALLBACK_URL=
```

## Database

The PostgreSQL schema is in [backend/db/schema.sql](C:\Users\mavdev\source\repos\hotel-management\backend\db\schema.sql).

For local development without PostgreSQL, the backend falls back to seeded in-memory data so the booking flow still runs.

## Implemented endpoints

- `GET /api/rooms`
- `POST /api/rooms`
- `GET /api/bookings`
- `GET /api/bookings/:bookingId`
- `POST /api/bookings`
- `POST /api/payments`
- `POST /api/payments/mpesa/stk-push`
- `POST /api/payments/mpesa/callback`
- `POST /api/check-in/:bookingId`
- `POST /api/check-out/:bookingId`
- `GET /api/invoices/:bookingId`
- `GET /api/availability?startDate=&endDate=&type=`
- `GET /api/services`
- `POST /api/auth/login`
- `GET /api/admin/dashboard`
- `GET /api/admin/reservations`
- `POST /api/admin/reservations`
- `PATCH /api/admin/reservations/:bookingId`
- `DELETE /api/admin/reservations/:bookingId`
- `GET /api/admin/rooms`
- `PATCH /api/admin/rooms/:roomId/status`

## Seeded admin login

Use the following seeded credentials for the admin portal:

```text
Email: admin@lakenaivasharesort.com
Password: Admin@123
```

## Guest checkout flow

The guest flow now runs as:

1. choose dates and room
2. submit booking details
3. land on `/payment/:bookingId`
4. complete payment
5. land on `/confirmation/:bookingId`

The current payment step uses a mock gateway abstraction so the flow is end-to-end functional without live Stripe or PayPal keys.

## M-Pesa STK Push

M-Pesa is now available in the guest payment page as `M-Pesa STK Push`.

- Default STK push number in the UI: `0742607765`
- If Daraja credentials are not configured, the app uses a mock-success fallback for local development.
- For live or sandbox Daraja requests, set the `MPESA_*` environment variables in `backend/.env`.
- `MPESA_CALLBACK_URL` must point to the public backend callback route:

```text
POST /api/payments/mpesa/callback
```

For local sandbox testing with Daraja, expose the backend publicly using a tunnel such as ngrok and use that public callback URL.

## Next steps

- wire live Stripe and PayPal checkout
- replace seeded data flow with PostgreSQL persistence throughout
- add role-based admin permissions and password hashing
- add automated tests for booking overlaps, check-in, checkout, and invoice generation
