import express from "express";
import {
  createRecord,
  getRecordByAppointment,
  getMyRecords
} from "../controllers/recordController.js";

import { protect, doctorOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Doctor ghi bệnh án
router.post("/", protect, doctorOnly, createRecord);

// Doctor xem bệnh án theo appointment
router.get("/appointment/:id", protect, doctorOnly, getRecordByAppointment);

// User xem bệnh án của mình
router.get("/my", protect, getMyRecords);

export default router;
