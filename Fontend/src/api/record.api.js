import api from "./axios";

export const recordApi = {
  create: (data) => api.post("/records", data), // doctor
  my: () => api.get("/records/my"), // user
  detail: (id) => api.get(`/records/detail/${id}`), // user
};
