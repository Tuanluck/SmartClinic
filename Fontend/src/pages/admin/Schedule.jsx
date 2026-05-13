import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import { adminApi } from "../../api/admin.api";
import { toast } from "../../components/common/Toaster.jsx";

const DAYS = [
  { label: "CN", value: 0 },
  { label: "T2", value: 1 },
  { label: "T3", value: 2 },
  { label: "T4", value: 3 },
  { label: "T5", value: 4 },
  { label: "T6", value: 5 },
  { label: "T7", value: 6 },
];

export default function Schedule() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [doctors, setDoctors] = React.useState([]);

  const [form, setForm] = React.useState({
    doctor_id: "",
    start_date: "",
    end_date: "",
    days_of_week: [1, 2, 3, 4, 5], // mặc định T2–T6
    start_time: "08:00",
    end_time: "12:00",
    slot_minutes: 30,
  });

  // Load doctors
  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await adminApi.doctors();
        setDoctors(Array.isArray(res.data) ? res.data : []);
      } catch {
        toast("Không tải được danh sách bác sĩ", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const toggleDay = (day) => {
    setForm((p) => ({
      ...p,
      days_of_week: p.days_of_week.includes(day)
        ? p.days_of_week.filter((d) => d !== day)
        : [...p.days_of_week, day],
    }));
  };

  const submit = async () => {
    if (
      !form.doctor_id ||
      !form.start_date ||
      !form.end_date ||
      !form.days_of_week.length
    ) {
      return toast("Vui lòng nhập đủ thông tin", "error");
    }

    if (form.start_time >= form.end_time) {
      return toast("Giờ kết thúc phải sau giờ bắt đầu", "error");
    }

    setSaving(true);
    try {
      const res = await adminApi.generateWeeklySchedules({
        doctor_id: Number(form.doctor_id),
        start_date: form.start_date,
        end_date: form.end_date,
        days: form.days_of_week, // ✅ ĐÚNG
        start_time: form.start_time,
        end_time: form.end_time,
        slot_minutes: Number(form.slot_minutes),
      });

      toast(res.data?.message || "Tạo lịch tuần thành công", "success");
    } catch (e) {
      toast(e?.response?.data?.message || "Tạo lịch thất bại", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div className="rounded-2xl border bg-white p-5">
        <div className="text-lg font-semibold">
          Admin – Tạo lịch làm việc theo tuần
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Doctor */}
            <label>
              <div className="text-sm font-medium mb-1">Bác sĩ</div>
              <select
                className="w-full rounded-xl border px-3 py-2"
                value={form.doctor_id}
                onChange={(e) =>
                  setForm((p) => ({ ...p, doctor_id: e.target.value }))
                }
              >
                <option value="">Chọn bác sĩ...</option>
                {doctors.map((d) => (
                  <option key={d.doctor_id} value={d.doctor_id}>
                    {d.doctor_name} – {d.specialty_name}
                  </option>
                ))}
              </select>
            </label>

            <Input
              label="Từ ngày"
              type="date"
              value={form.start_date}
              onChange={(e) =>
                setForm((p) => ({ ...p, start_date: e.target.value }))
              }
            />

            <Input
              label="Đến ngày"
              type="date"
              value={form.end_date}
              onChange={(e) =>
                setForm((p) => ({ ...p, end_date: e.target.value }))
              }
            />

            {/* Days */}
            <div className="sm:col-span-2">
              <div className="text-sm font-medium mb-1">Ngày làm việc</div>
              <div className="flex gap-2 flex-wrap">
                {DAYS.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => toggleDay(d.value)}
                    className={
                      "px-3 py-1 rounded-lg border text-sm " +
                      (form.days_of_week.includes(d.value)
                        ? "bg-black text-white"
                        : "bg-white")
                    }
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Giờ bắt đầu"
              type="time"
              value={form.start_time}
              onChange={(e) =>
                setForm((p) => ({ ...p, start_time: e.target.value }))
              }
            />

            <Input
              label="Giờ kết thúc"
              type="time"
              value={form.end_time}
              onChange={(e) =>
                setForm((p) => ({ ...p, end_time: e.target.value }))
              }
            />

            <label>
              <div className="text-sm font-medium mb-1">Độ dài slot (phút)</div>
              <select
                className="w-full rounded-xl border px-3 py-2"
                value={form.slot_minutes}
                onChange={(e) =>
                  setForm((p) => ({ ...p, slot_minutes: e.target.value }))
                }
              >
                {[15, 20, 30, 45, 60].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <Button onClick={submit} disabled={saving}>
            {saving ? "Đang tạo..." : "Tạo lịch tuần"}
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
