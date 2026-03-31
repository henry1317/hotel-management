import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AdminLoginForm from "../components/AdminLoginForm";
import { loginAdmin, saveAdminSession } from "../services/api";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (credentials) => {
    try {
      setLoading(true);
      setError("");
      const { data } = await loginAdmin(credentials);
      saveAdminSession(data);
      navigate(location.state?.from || "/admin");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <AdminLoginForm onLogin={handleLogin} error={error} loading={loading} />
    </div>
  );
}

export default LoginPage;
