import db from "../config/db.js";

/**
 * ADMIN tạo lịch theo 1 ngày
 * POST /api/admin/schedules/generate
 */
export const generateSchedules = async (req, res) => {
  try {
    const { doctor_id, date, start_time, end_time, slot_minutes } = req.body;

    if (!doctor_id || !date || !start_time || !end_time || !slot_minutes) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [doctor] = await db.query("SELECT id FROM doctors WHERE id=?", [doctor_id]);
    if (doctor.length === 0) {
      return res.status(400).json({ message: "Doctor not found" });
    }

    const start = new Date(`${date}T${start_time}`);
    const end = new Date(`${date}T${end_time}`);

    const slots = [];
    let cur = new Date(start);

    while (cur < end) {
      const next = new Date(cur);
      next.setMinutes(next.getMinutes() + Number(slot_minutes));
      if (next > end) break;

      slots.push([
        doctor_id,
        date,
        cur.toTimeString().slice(0, 5),
        next.toTimeString().slice(0, 5),
      ]);
      cur = next;
    }

    if (!slots.length) {
      return res.status(400).json({ message: "No slots generated" });
    }

    await db.query(
      `INSERT INTO doctor_schedules (doctor_id, date, start_time, end_time)
       VALUES ?`,
      [slots]
    );

    res.json({ message: `Created ${slots.length} slots` });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

/**
 * ADMIN tạo lịch cho CẢ TUẦN
 * POST /api/admin/schedules/generate-week
 */
export const generateWeeklySchedules = async (req, res) => {
  try {
    const {
      doctor_id,
      start_date,
      end_date,
      start_time,
      end_time,
      slot_minutes,
      days, // [1,2,3,4,5]
    } = req.body;

    if (
      !doctor_id ||
      !start_date ||
      !end_date ||
      !start_time ||
      !end_time ||
      !slot_minutes ||
      !Array.isArray(days)
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [doctor] = await db.query("SELECT id FROM doctors WHERE id=?", [doctor_id]);
    if (doctor.length === 0) {
      return res.status(400).json({ message: "Doctor not found" });
    }

    const slots = [];
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      if (!days.includes(d.getDay())) continue;

      let cur = new Date(`${d.toISOString().slice(0, 10)}T${start_time}`);
      const end = new Date(`${d.toISOString().slice(0, 10)}T${end_time}`);

      while (cur < end) {
        const next = new Date(cur);
        next.setMinutes(next.getMinutes() + Number(slot_minutes));
        if (next > end) break;

        slots.push([
          doctor_id,
          d.toISOString().slice(0, 10),
          cur.toTimeString().slice(0, 5),
          next.toTimeString().slice(0, 5),
        ]);
        cur = next;
      }
    }

    if (!slots.length) {
      return res.status(400).json({ message: "No schedules generated" });
    }

    await db.query(
      `INSERT INTO doctor_schedules (doctor_id, date, start_time, end_time)
       VALUES ?`,
      [slots]
    );

    res.json({ message: `Created ${slots.length} slots (weekly)` });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
