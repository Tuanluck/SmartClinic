import api from "./axios";

export const medicalApi = {
  my: () => api.get("/medical/me"),
  update: (data) => api.put("/medical/update", data),
};
