import React from "react";
import { Link, useNavigate } from "react-router-dom";
import LoginForm from "../../components/auth/LoginForm";
import { useAuth } from "../../context/AuthContext";
import { toast } from "../../components/common/Toaster.jsx";

export default function Login() {
  const { login, user } = useAuth();
  const nav = useNavigate();
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (user?.role) {
      nav(user.role === "admin" ? "/admin" : user.role === "doctor" ? "/doctor" : "/user", { replace: true });
    }
  }, [user, nav]);

  const handle = async ({ email, password }) => {
    setLoading(true);
    try {
      await login(email, password);
      // redirect happens via user effect
    } catch (e) {
      toast(e?.response?.data?.message || e.message || "Login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <div className="text-xl font-semibold text-slate-900">Login</div>
            <div className="text-sm text-slate-600">SmartClinic portal</div>
          </div>
          <LoginForm onSubmit={handle} loading={loading} />
          <div className="mt-4 text-sm text-slate-600">
            No account? <Link className="font-medium text-slate-900 underline" to="/register">Register</Link>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Tip: Set <code className="rounded bg-slate-100 px-1">VITE_API_BASE_URL</code> if backend is not localhost.
          </div>
        </div>
      </div>
    </div>
  );
}
