import MainLayout from "../../components/layout/MainLayout";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-xl font-semibold text-slate-900">Admin Dashboard</div>
        <div className="mt-2 text-sm text-slate-600">
          Xin chào, {user?.name || "Admin"}. Quản trị users, specialties, doctors.
        </div>
      </div>
    </MainLayout>
  );
}
