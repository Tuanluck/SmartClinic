import api from "./axios";

export const prescriptionApi = {
  create: (data) => api.post("/prescriptions", data), // doctor
  addMedication: (data) => api.post("/prescriptions/medications", data), // doctor
  byRecord: (recordId) => api.get(`/prescriptions/record/${recordId}`), // doctor
  my: () => api.get("/prescriptions/my"), // user
  detail: (id) => api.get(`/prescriptions/detail/${id}`), // user
};
