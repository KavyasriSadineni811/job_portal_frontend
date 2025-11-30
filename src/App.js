import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateJob from "./pages/CreateJob";
import ApplyJob from "./pages/ApplyJob";
import MyApplications from "./pages/MyApplications";
import JobApplications from "./pages/JobApplications";
import JobDetails from "./pages/JobDetails";
import EditJob from "./pages/EditJob";
import DeleteJob from "./pages/DeleteJob"; // if you built delete page

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-4">
        <Routes>

          {/* Redirect to dashboard if token exists */}
          <Route
            path="/"
            element={token ? <Navigate to="/dashboard" /> : <Login />}
          />

          {/* Auth pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard (Protected but login handles it) */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Job CRUD */}
          <Route path="/create-job" element={<CreateJob />} />
          <Route path="/job/:id/edit" element={<EditJob />} />
          {DeleteJob && <Route path="/job/:id/delete" element={<DeleteJob />} />}

          {/* Job Details */}
          <Route path="/job/:id" element={<JobDetails />} />

          {/* Applications */}
          <Route path="/apply" element={<ApplyJob />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/job/:jobId/applications" element={<JobApplications />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
