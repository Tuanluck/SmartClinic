import React from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { scheduleApi } from "../../api/schedule.api";
import { appointmentApi } from "../../api/appointment.api";
import Button from "../../components/common/Button";
import { toast } from "../../components/common/Toaster.jsx";

function groupByDate(arr) {
  return arr.reduce((acc, item) => {
    acc[item.date] = acc[item.date] || [];
    acc[item.date].push(item);
    return acc;
  }, {});
}

export default function DoctorDetail() {
  const { id } = useParams(); // doctor_id
  const [loading, setLoading] = React.useState(true);
  const [slots, setSlots] = React.useState([]);
  const [selected, setSelected] = React.useState(null);
  const [reason, setReason] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const load = async () => {
    setLoading(true);
    try {
      // chỉ lấy slot còn trống
      const res = await scheduleApi.getByDoctor(id, { available: 1 });
      setSlots(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      toast(e?.response?.data?.message || "Không tải được lịch", "error");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const book = async () => {
    if (!selected) return toast("Vui lòng chọn 1 slot", "error");

    setSaving(true);
    try {
      await appointmentApi.create({
        doctor_id: Number(id),
        schedule_id: Number(selected.id),
        reason: reason || null,
      });
      toast("Đặt lịch thành công!", "success");
      setSelected(null);
      setReason("");
      await load(); // refresh để slot biến mất
    } catch (e) {
      toast(e?.response?.data?.message || "Đặt lịch thất bại", "error");
    } finally {
      setSaving(false);
    }
  };

  const grouped = groupByDate(slots);
  const dates = Object.keys(grouped).sort();

  return (
    <MainLayout>
      <div className="rounded-2xl border bg-white p-5">
        <div className="text-lg font-semibold">Đặt lịch khám</div>

        {loading ? (
          <div className="mt-4 text-sm text-slate-500">Đang tải...</div>
        ) : (
          <>
            {!slots.length ? (
              <div className="mt-4 text-sm text-slate-500">
                Hiện chưa có lịch trống.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {dates.map((d) => (
                  <div key={d} className="rounded-xl border p-3">
                    <div className="font-semibold mb-2">{d}</div>
                    <div className="flex flex-wrap gap-2">
                      {grouped[d].map((s) => {
                        const active = selected?.id === s.id;
                        return (
                          <button
                            key={s.id}
                            onClick={() => setSelected(s)}
                            className={
                              "rounded-lg border px-3 py-2 text-sm " +
                              (active
                                ? "bg-black text-white"
                                : "bg-white hover:bg-slate-50")
                            }
                          >
                            {s.start_time} - {s.end_time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <textarea
              className="mt-4 w-full rounded-xl border p-3 text-sm"
              placeholder="Lý do khám (không bắt buộc)"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <div className="mt-3 flex justify-end">
              <Button onClick={book} disabled={saving || !selected}>
                {saving ? "Đang đặt..." : "Xác nhận đặt lịch"}
              </Button>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}
