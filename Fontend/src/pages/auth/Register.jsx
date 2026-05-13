import React from "react";
import { Link, useNavigate } from "react-router-dom";
import RegisterForm from "../../components/auth/RegisterForm";
import { useAuth } from "../../context/AuthContext";
import { toast } from "../../components/common/Toaster.jsx";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [loading, setLoading] = React.useState(false);

  const handle = async ({ name, email, password }) => {
    setLoading(true);
    try {
      await register(name, email, password);
      nav("/login");
    } catch (e) {
      toast(e?.response?.data?.message || e.message || "Register failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <div className="text-xl font-semibold text-slate-900">Register</div>
            <div className="text-sm text-slate-600">Create patient account</div>
          </div>
          <RegisterForm onSubmit={handle} loading={loading} />
          <div className="mt-4 text-sm text-slate-600">
            Already have account? <Link className="font-medium text-slate-900 underline" to="/login">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
