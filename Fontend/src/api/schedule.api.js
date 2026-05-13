import api from "./axios";

export const scheduleApi = {
  create: (data) => api.post("/schedules", data), // doctor
  getByDoctor: (doctor_id, params) => api.get(`/schedules/doctor/${doctor_id}`, { params }),
  update: (id, data) => api.put(`/schedules/${id}`, data),
  getMyDoctorSchedules: () => api.get("/schedules/doctor/my"),
};
