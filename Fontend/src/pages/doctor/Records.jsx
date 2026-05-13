import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { appointmentApi } from "../../api/appointment.api";
import { recordApi } from "../../api/record.api";
import { toast } from "../../components/common/Toaster.jsx";

export default function DoctorRecords() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [appointments, setAppointments] = React.useState([]);
  const [form, setForm] = React.useState({
    appointment_id: "",
    diagnosis: "",
    symptoms: "",
    treatment: "",
  });

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await appointmentApi.doctorMy();
        const list = res.data?.appointments ?? res.data ?? [];
        // recommend completed/approved appointments
        setAppointments(Array.isArray(list) ? list : []);
      } catch (e) {
        toast(e?.response?.data?.message || "Không tải được danh sách lịch hẹn", "error");
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const createRecord = async () => {
    setSaving(true);
    try {
      await recordApi.create({
        appointment_id: Number(form.appointment_id),
        diagnosis: form.diagnosis,
        symptoms: form.symptoms,
        treatment: form.treatment,
      });
      toast("Đã tạo bệnh án", "success");
      setForm({ appointment_id: "", diagnosis: "", symptoms: "", treatment: "" });
    } catch (e) {
      toast(e?.response?.data?.message || "Tạo bệnh án thất bại", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-lg font-semibold text-slate-900">Create Medical Record</div>
        <div className="text-sm text-slate-600">Chọn lịch hẹn và ghi bệnh án.</div>

        {loading ? (
          <div className="mt-4"><Loader /></div>
        ) : appointments.length ? (
          <>
            <label className="mt-4 block">
              <div className="mb-1 text-sm font-medium text-slate-700">Appointment</div>
              <select
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                value={form.appointment_id}
                onChange={(e) => setForm((p) => ({ ...p, appointment_id: e.target.value }))}
                required
              >
                <option value="" disabled>Select...</option>
                {appointments.map((a) => (
                  <option key={a.id} value={a.id}>
                    #{a.id} • {a.status} • schedule {a.schedule_id || a.schedule?.id || "—"}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-3 grid grid-cols-1 gap-3">
              <Input label="Diagnosis" value={form.diagnosis} onChange={(e) => setForm((p) => ({ ...p, diagnosis: e.target.value }))} />
              <Input label="Symptoms" value={form.symptoms} onChange={(e) => setForm((p) => ({ ...p, symptoms: e.target.value }))} />
              <Input label="Treatment" value={form.treatment} onChange={(e) => setForm((p) => ({ ...p, treatment: e.target.value }))} />
            </div>

            <div className="mt-3 flex justify-end">
              <Button
                onClick={createRecord}
                disabled={saving || !form.appointment_id || !form.diagnosis}
              >
                {saving ? "Saving..." : "Create record"}
              </Button>
            </div>
          </>
        ) : (
          <div className="mt-4"><EmptyState title="No appointments" description="Bạn chưa có lịch hẹn." /></div>
        )}
      </div>
    </MainLayout>
  );
}
