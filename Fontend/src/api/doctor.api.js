import api from "./axios";

/**
 * NOTE:
 * Your doc shows GET /doctors/:id. Many backends also implement GET /doctors for list.
 * This frontend uses GET /doctors by default. If your backend doesn't have it,
 * add it or change getDoctors() to the correct route.
 */
export const doctorApi = {
  list: () => api.get("/doctors"),
  detail: (id) => api.get(`/doctors/${id}`),
  create: (data) => api.post("/doctors/create", data), // admin
  update: (id, data) => api.put(`/doctors/update/${id}`, data), // admin
};
