import React, { useState } from "react";
import { createJob } from "../services/api";
import { useNavigate } from "react-router-dom";

const CreateJobPage = () => {
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setJobData({ ...jobData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createJob(jobData);
      setSuccess("Job created successfully!");
      setError("");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to create job");
      setSuccess("");
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "24px auto" }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title">Create New Job</h4>
          <form onSubmit={handleSubmit} className="mt-3">
            <input
              name="title"
              placeholder="Job Title"
              value={jobData.title}
              onChange={handleChange}
              className="form-control mb-2"
              required
            />
            <input
              name="company"
              placeholder="Company Name"
              value={jobData.company}
              onChange={handleChange}
              className="form-control mb-2"
              required
            />
            <input
              name="location"
              placeholder="Location"
              value={jobData.location}
              onChange={handleChange}
              className="form-control mb-2"
              required
            />
            <input
              name="salary"
              placeholder="Salary (optional)"
              value={jobData.salary}
              onChange={handleChange}
              className="form-control mb-2"
            />
            <textarea
              name="description"
              placeholder="Job description"
              value={jobData.description}
              onChange={handleChange}
              className="form-control mb-2"
              rows="5"
              required
            />
            <button className="btn btn-success w-100" type="submit">create Job</button>
            {success && <div className="mt-3 text-success">{success}</div>}
            {error && <div className="mt-3 text-danger">{error}</div>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateJobPage;