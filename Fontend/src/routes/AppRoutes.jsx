import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";

import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";

import UserDashboard from "../pages/user/Dashboard.jsx";
import UserDoctors from "../pages/user/Doctors.jsx";
import UserDoctorDetail from "../pages/user/DoctorDetail.jsx";
import UserAppointments from "../pages/user/Appointments.jsx";
import UserMedicalProfile from "../pages/user/MedicalProfile.jsx";
import UserRecords from "../pages/user/Records.jsx";
import UserRecordDetail from "../pages/user/RecordDetail.jsx";
import UserPrescriptions from "../pages/user/Prescriptions.jsx";
import UserPrescriptionDetail from "../pages/user/PrescriptionDetail.jsx";

import DoctorDashboard from "../pages/doctor/Dashboard.jsx";
import DoctorSchedule from "../pages/doctor/Schedule.jsx";
import DoctorAppointments from "../pages/doctor/Appointments.jsx";
import DoctorRecords from "../pages/doctor/Records.jsx";

import AdminDashboard from "../pages/admin/Dashboard.jsx";
import AdminUsers from "../pages/admin/Users.jsx";
import AdminSpecialties from "../pages/admin/Specialties.jsx";
import AdminDoctors from "../pages/admin/Doctors.jsx";
import AdminSchedules from "../pages/admin/Schedule.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* USER */}
      <Route element={<ProtectedRoute allowRoles={["user"]} />}>
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/doctors" element={<UserDoctors />} />
        <Route path="/user/doctors/:id" element={<UserDoctorDetail />} />
        <Route path="/user/appointments" element={<UserAppointments />} />
        <Route path="/user/medical-profile" element={<UserMedicalProfile />} />
        <Route path="/user/records" element={<UserRecords />} />
        <Route path="/user/records/:id" element={<UserRecordDetail />} />
        <Route path="/user/prescriptions" element={<UserPrescriptions />} />
        <Route path="/user/prescriptions/:id" element={<UserPrescriptionDetail />} />
      </Route>

      {/* DOCTOR */}
      <Route element={<ProtectedRoute allowRoles={["doctor"]} />}>
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/schedule" element={<DoctorSchedule />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/records" element={<DoctorRecords />} />
      </Route>

      {/* ADMIN */}
      <Route element={<ProtectedRoute allowRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/specialties" element={<AdminSpecialties />} />
        <Route path="/admin/doctors" element={<AdminDoctors />} />
        <Route path="/admin/schedules" element={<AdminSchedules />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
