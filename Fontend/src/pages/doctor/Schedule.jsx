import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { scheduleApi } from "../../api/schedule.api";
import { toast } from "../../components/common/Toaster.jsx";

const getWeekRange = () => {
  const now = new Date();
  const day = now.getDay() || 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - day + 1);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return {
    from: monday.toISOString().slice(0, 10),
    to: sunday.toISOString().slice(0, 10),
  };
};

const groupByDate = (arr) =>
  arr.reduce((acc, x) => {
    acc[x.date] = acc[x.date] || [];
    acc[x.date].push(x);
    return acc;
  }, {});

export default function Schedule() {
  const [slots, setSlots] = React.useState([]);
  const week = getWeekRange();

  React.useEffect(() => {
    (async () => {
      try {
        const res = await scheduleApi.getMyDoctorSchedules(week);
        setSlots(Array.isArray(res.data) ? res.data : []);
      } catch {
        toast("Không tải được lịch", "error");
      }
    })();
  }, []);

  const grouped = groupByDate(slots);
  const dates = Object.keys(grouped).sort();

  return (
    <MainLayout>
      <div className="rounded-2xl border bg-white p-5">
        <div className="text-lg font-semibold">Lịch làm việc tuần này</div>

        <div className="mt-4 space-y-4">
          {dates.map((d) => (
            <div key={d} className="rounded-xl border p-3">
              <div className="font-semibold mb-2">{d}</div>
              <div className="flex flex-wrap gap-2">
                {grouped[d].map((s) => (
                  <div
                    key={s.id}
                    className={
                      "rounded-lg border px-3 py-2 text-sm " +
                      (s.is_available ? "bg-white" : "bg-slate-100")
                    }
                  >
                    {s.start_time} - {s.end_time}
                    <div className="text-xs text-slate-500">
                      {s.is_available ? "Trống" : "Đã đặt"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {!dates.length && (
            <div className="text-sm text-slate-500">Chưa có lịch.</div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
