import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
});

export function getAdminSession() {
  const raw = localStorage.getItem("lake-naivasha-admin-session");
  return raw ? JSON.parse(raw) : null;
}

export function saveAdminSession(session) {
  localStorage.setItem("lake-naivasha-admin-session", JSON.stringify(session));
}

export function clearAdminSession() {
  localStorage.removeItem("lake-naivasha-admin-session");
}

api.interceptors.request.use((config) => {
  const session = getAdminSession();
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

export const getRooms = (params) => api.get("/rooms", { params });
export const getAvailability = (params) => api.get("/availability", { params });
export const createBooking = (payload) => api.post("/bookings", payload);
export const getBookingById = (bookingId) => api.get(`/bookings/${bookingId}`);
export const processPayment = (payload) => api.post("/payments", payload);
export const initiateMpesaStkPush = (payload) => api.post("/payments/mpesa/stk-push", payload);
export const getServices = () => api.get("/services");
export const loginAdmin = (payload) => api.post("/auth/login", payload);
export const getAdminDashboard = () => api.get("/admin/dashboard");
export const getAdminReservations = (params) => api.get("/admin/reservations", { params });
export const createManualReservation = (payload) => api.post("/admin/reservations", payload);
export const updateReservation = (bookingId, payload) =>
  api.patch(`/admin/reservations/${bookingId}`, payload);
export const cancelReservation = (bookingId) => api.delete(`/admin/reservations/${bookingId}`);
export const getAdminRooms = () => api.get("/admin/rooms");
export const updateRoomStatus = (roomId, status) =>
  api.patch(`/admin/rooms/${roomId}/status`, { status });
export const checkInBooking = (bookingId) => api.post(`/check-in/${bookingId}`);
export const checkOutBooking = (bookingId) => api.post(`/check-out/${bookingId}`);

export default api;
