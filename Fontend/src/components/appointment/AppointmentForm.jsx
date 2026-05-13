import React from "react";
import Button from "../common/Button";
import Input from "../common/Input";

export default function AppointmentForm({ schedules = [], onSubmit, loading }) {
  const [scheduleId, setScheduleId] = React.useState("");
  const [reason, setReason] = React.useState("");

  return (
    <form
      className="mt-3 flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ schedule_id: Number(scheduleId), reason });
      }}
    >
      <label className="block">
        <div className="mb-1 text-sm font-medium text-slate-700">Choose schedule</div>
        <select
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          value={scheduleId}
          onChange={(e) => setScheduleId(e.target.value)}
          required
        >
          <option value="" disabled>
            Select...
          </option>
          {schedules.map((s) => (
            <option key={s.id} value={s.id}>
              {s.date} • {s.time_start || s.start_time} - {s.time_end || s.end_time}
            </option>
          ))}
        </select>
      </label>

      <Input
        label="Reason"
        placeholder="Describe your symptoms / reason..."
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        required
      />

      <Button type="submit" disabled={loading || !schedules.length}>
        {loading ? "Booking..." : "Book appointment"}
      </Button>
      {!schedules.length ? (
        <div className="text-xs text-slate-500">No available schedules.</div>
      ) : null}
    </form>
  );
}
