import api from "./axios";

export const appointmentApi = {
  create: (data) => api.post("/appointments", data),
  my: () => api.get("/appointments/my"),
  cancel: (id) => api.put(`/appointments/cancel/${id}`),
  doctorMy: () => api.get("/appointments/doctor/my"),
  approve: (id) => api.put(`/appointments/approve/${id}`),
  reject: (id) => api.put(`/appointments/reject/${id}`),
};
