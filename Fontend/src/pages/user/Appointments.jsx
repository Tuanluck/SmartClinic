import { useEffect, useState } from "react";
import { appointmentApi } from "../../api/appointment.api";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  const load = async () => {
    const res = await appointmentApi.my();
    setAppointments(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    if (!window.confirm("Hủy lịch này?")) return;
    await appointmentApi.cancel(id);
    load();
  };

  return (
    <div className="p-6 bg-white rounded-xl">
      <h2 className="text-xl font-bold mb-4">Lịch hẹn của tôi</h2>

      {appointments.map((a) => (
        <div key={a.appointment_id} className="border p-4 mb-3 rounded">
          <p><b>Bác sĩ:</b> {a.doctor_name}</p>
          <p><b>Thời gian:</b> {a.date} {a.start_time} - {a.end_time}</p>
          <p><b>Lý do:</b> {a.reason}</p>
          <p><b>Trạng thái:</b> {a.status}</p>

          {a.status === "pending" && (
            <button
              onClick={() => cancel(a.appointment_id)}
              className="mt-2 text-red-600"
            >
              Hủy lịch
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
