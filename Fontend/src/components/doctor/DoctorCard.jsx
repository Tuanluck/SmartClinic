import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const name = doctor?.user?.name || doctor?.name || `Doctor #${doctor?.id ?? ""}`;
  const specialty = doctor?.specialty?.name || doctor?.specialty_name || doctor?.specialty || "Specialty";
  const workTime = doctor?.work_time || doctor?.workTime || "";
  const exp = doctor?.years_experience ?? doctor?.yearsExperience;

  return (
    <Link
      to={`/user/doctors/${doctor.id}`}
      className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-slate-900 group-hover:underline">{name}</div>
          <div className="mt-1 text-sm text-slate-600">{specialty}</div>
          <div className="mt-2 text-xs text-slate-500">
            {workTime ? `Work time: ${workTime}` : "Work time: —"}
            {exp != null ? ` • Exp: ${exp}y` : ""}
          </div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
          {String(name).trim().slice(0, 1).toUpperCase()}
        </div>
      </div>
    </Link>
  );
}
