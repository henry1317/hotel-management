import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import AmenitiesPage from "./pages/AmenitiesPage";
import BookingPage from "./pages/BookingPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import PaymentPage from "./pages/PaymentPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<BookingPage />} />
        <Route path="/amenities" element={<AmenitiesPage />} />
        <Route path="/payment/:bookingId" element={<PaymentPage />} />
        <Route path="/confirmation/:bookingId" element={<ConfirmationPage />} />
        <Route path="/admin" element={<DashboardPage />} />
        <Route path="/admin/login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default App;
