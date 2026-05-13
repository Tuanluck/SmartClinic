import api from "./axios";

export const adminApi = {
  createSpecialty: (data) => api.post("/admin/specialties", data),


  // users
  users: () => api.get("/admin/users"),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),

  // doctors
  doctors: () => api.get("/doctors"),
  createDoctor: (data) => api.post("/admin/doctors", data),

  // specialties
  specialties: () => api.get("/admin/specialties"),

  // schedules
  generateSchedules: (data) =>
    api.post("/admin/schedules/generate", data),

  generateWeeklySchedules: (data) =>
    api.post("/admin/schedules/generate-week", data),
};
