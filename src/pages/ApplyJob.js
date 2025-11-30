import React, { useState } from "react";
import { applyForJob } from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

const ApplyJob = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const jobId = location.state?.jobId;

  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      setMessage("Please upload your resume!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      await applyForJob(jobId, formData);

      setMessage("Application submitted successfully!");

      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("Failed to submit application");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Apply for Job</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Upload Resume</label>
          <input
            type="file"
            className="form-control"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResume(e.target.files[0])}
          />
        </div>

        <button className="btn btn-success" type="submit">
          Submit Application
        </button>
      </form>

      {message && <p className="mt-3 text-primary">{message}</p>}
    </div>
  );
};

export default ApplyJob;