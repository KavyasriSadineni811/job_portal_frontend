// src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`; // FIXED
  }
  return req;
});

/* ============================
      AUTH APIS
============================ */
export const register = (data) => API.post("/api/auth/register", data);
export const login = (data) => API.post("/api/auth/login", data);

// Switch Role (Admin <-> User)
export const switchUserRole = () => API.put("/api/user/switch-role");


/* ============================
      JOB APIS
============================ */

// Create Job (Admin)
export const createJob = (data) => API.post("/api/jobs", data);

// Get all jobs
export const getJobs = () => API.get("/api/jobs");

// Get job details
export const getJobDetails = (id) => API.get(`/api/jobs/${id}`); // FIXED

// Update job
export const updateJob = (id, data) =>
  API.put(`/api/jobs/${id}`, data); // FIXED

// Delete job
export const deleteJob = (id) =>
  API.delete(`/api/jobs/${id}`); // FIXED


/* ============================
      APPLICATION APIS
============================ */

// Apply for job
export const applyForJob = (jobId, formData) =>
  API.post(`/api/application/apply/${jobId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  }); // FIXED

// Get applications submitted by logged user
export const getMyApplications = () =>
  API.get("/api/application/mine");

// Admin: Get all applications for specific job
export const getApplicationsByJob = (jobId) =>
  API.get(`/api/jobs/${jobId}/applications`); // FIXED

// Admin: Update application status
export const updateApplicationStatus = (appId, data) =>
  API.put(`/api/jobs/applications/${appId}`, data); // FIXED


export default API;
