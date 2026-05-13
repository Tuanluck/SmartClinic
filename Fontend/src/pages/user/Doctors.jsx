import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import DoctorCard from "../../components/doctor/DoctorCard";
import { doctorApi } from "../../api/doctor.api";
import { toast } from "../../components/common/Toaster.jsx";
import Input from "../../components/common/Input";

export default function Doctors() {
  const [loading, setLoading] = React.useState(true);
  const [doctors, setDoctors] = React.useState([]);
  const [q, setQ] = React.useState("");

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await doctorApi.list();
        const data = res.data?.doctors ?? res.data ?? [];
        setDoctors(Array.isArray(data) ? data : []);
      } catch (e) {
        toast(e?.response?.data?.message || "Không tải được danh sách bác sĩ. Kiểm tra API GET /doctors", "error");
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = doctors.filter((d) => {
    const name = (d?.user?.name || d?.name || "").toLowerCase();
    const spec = (d?.specialty?.name || d?.specialty_name || d?.specialty || "").toLowerCase();
    const s = q.toLowerCase().trim();
    if (!s) return true;
    return name.includes(s) || spec.includes(s);
  });

  return (
    <MainLayout>
      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">Doctors</div>
          <div className="text-sm text-slate-600">Chọn bác sĩ để xem lịch và đặt hẹn.</div>
        </div>
        <div className="w-full sm:w-80">
          <Input placeholder="Search by name/specialty..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : filtered.length ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      ) : (
        <EmptyState title="No doctors" description="Chưa có bác sĩ hoặc API list chưa đúng route." />
      )}
    </MainLayout>
  );
}
