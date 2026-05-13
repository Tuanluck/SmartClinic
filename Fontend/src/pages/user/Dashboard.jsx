import MainLayout from "../../components/layout/MainLayout";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-xl font-semibold text-slate-900">Welcome, {user?.name || "User"} 👋</div>
        <div className="mt-2 text-sm text-slate-600">
          Bạn có thể xem bác sĩ, đặt lịch khám, theo dõi bệnh án và đơn thuốc.
        </div>
      </div>
    </MainLayout>
  );
}
