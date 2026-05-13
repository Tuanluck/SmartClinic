import express from "express";
import {
  getScheduleByDoctor,
  getMyDoctorSchedules,
  createSchedule,
  updateSchedule,
} from "../controllers/scheduleController.js";

import { protect, doctorOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// user xem lịch của bác sĩ (public / user)
router.get("/doctor/:doctor_id", getScheduleByDoctor);

// DOCTOR xem lịch của CHÍNH MÌNH
router.get("/doctor/my", protect, doctorOnly, getMyDoctorSchedules);

// (optional) tạo / update lịch thủ công
router.post("/", protect, doctorOnly, createSchedule);
router.put("/:id", protect, doctorOnly, updateSchedule);

export default router;
