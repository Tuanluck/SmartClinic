import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Button from "../../components/common/Button";
import { appointmentApi } from "../../api/appointment.api";
import { toast } from "../../components/common/Toaster.jsx";

export default function Appointments() {
  const [items, setItems] = React.useState([]);

  const load = async () => {
    try {
      const res = await appointmentApi.getDoctorMy();
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      toast(e?.response?.data?.message || "Không tải lịch hẹn", "error");
    }
  };

  React.useEffect(() => {
    load();
  }, []);

  const approve = async (id) => {
    try {
      await appointmentApi.approve(id);
      toast("Đã duyệt lịch", "success");
      load();
    } catch (e) {
      toast(e?.response?.data?.message || "Duyệt thất bại", "error");
    }
  };

  const reject = async (id) => {
    try {
      await appointmentApi.reject(id);
      toast("Đã từ chối lịch", "success");
      load();
    } catch (e) {
      toast(e?.response?.data?.message || "Từ chối thất bại", "error");
    }
  };

  return (
    <MainLayout>
      <div className="rounded-2xl border bg-white p-5">
        <div className="text-lg font-semibold">Lịch hẹn của tôi</div>

        <div className="mt-4 space-y-2">
          {items.map((a) => (
            <div key={a.appointment_id} className="rounded-xl border p-3 text-sm flex items-center justify-between">
              <div>
                <div className="font-medium">{a.date} | {a.start_time}-{a.end_time}</div>
                <div className="text-slate-600">Bệnh nhân: {a.patient_name}</div>
                <div className="text-slate-500">Trạng thái: {a.status}</div>
              </div>

              {a.status === "pending" ? (
                <div className="flex gap-2">
                  <Button onClick={() => approve(a.appointment_id)}>Duyệt</Button>
                  <Button onClick={() => reject(a.appointment_id)} variant="outline">Từ chối</Button>
                </div>
              ) : null}
            </div>
          ))}
          {!items.length && <div className="text-sm text-slate-500">Chưa có lịch hẹn.</div>}
        </div>
      </div>
    </MainLayout>
  );
}
