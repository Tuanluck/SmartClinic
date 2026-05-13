import Button from "../common/Button";
import { formatDateTime } from "../../utils/format";

export default function AppointmentItem({ appt, role, onApprove, onReject, onCancel }) {
  const status = appt.status || "pending";
  const badge =
    status === "approved"
      ? "bg-green-50 text-green-700 border-green-200"
      : status === "rejected" || status === "cancelled"
      ? "bg-red-50 text-red-700 border-red-200"
      : status === "completed"
      ? "bg-slate-100 text-slate-700 border-slate-200"
      : "bg-yellow-50 text-yellow-700 border-yellow-200";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-slate-900">Appointment #{appt.id}</div>
          <div className="mt-1 text-xs text-slate-600">
            Created: {formatDateTime(appt.created_at || appt.createdAt)}
          </div>
          <div className="mt-2 text-sm text-slate-700">Reason: {appt.reason || "—"}</div>
          {appt.schedule ? (
            <div className="mt-2 text-xs text-slate-600">
              Schedule: {appt.schedule.date} • {appt.schedule.time_start} - {appt.schedule.time_end}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <div className={`rounded-full border px-3 py-1 text-xs font-semibold ${badge}`}>
            {String(status).toUpperCase()}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {role === "doctor" && status === "pending" ? (
          <>
            <Button onClick={() => onApprove(appt.id)}>Approve</Button>
            <Button variant="outline" onClick={() => onReject(appt.id)}>Reject</Button>
          </>
        ) : null}

        {role === "user" && status === "pending" ? (
          <Button variant="danger" onClick={() => onCancel(appt.id)}>
            Cancel
          </Button>
        ) : null}
      </div>
    </div>
  );
}
