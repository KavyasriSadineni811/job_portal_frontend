// src/pages/EditJob.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getJobDetails, updateJob } from "../services/api";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // If no token, prevent access
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    const fetchJob = async () => {
      try {
        const res = await getJobDetails(id);
        const job = res.data.job;

        setJobData({
          title: job.title || "",
          company: job.company || "",
          location: job.location || "",
          salary: job.salary || "",
          description: job.description || "",
        });
      } catch (err) {
        setError("Failed to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, navigate]);

  const handleChange = (e) => {
    setJobData({
      ...jobData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await updateJob(id, jobData);
      setSuccess("Job updated successfully ✔");

      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <h5 className="text-center mt-4">Loading...</h5>;

  return (
    <div style={{ maxWidth: 700, margin: "24px auto" }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title">Edit Job</h4>

          <form onSubmit={handleSubmit} className="mt-3">

            <input
              name="title"
              value={jobData.title}
              onChange={handleChange}
              className="form-control mb-2"
              placeholder="Job Title"
              required
            />

            <input
              name="company"
              value={jobData.company}
              onChange={handleChange}
              className="form-control mb-2"
              placeholder="Company"
              required
            />

            <input
              name="location"
              value={jobData.location}
              onChange={handleChange}
              className="form-control mb-2"
              placeholder="Location"
            />

            <input
              name="salary"
              value={jobData.salary}
              onChange={handleChange}
              className="form-control mb-2"
              placeholder="Salary"
            />

            <textarea
              name="description"
              value={jobData.description}
              onChange={handleChange}
              rows="6"
              className="form-control mb-2"
              placeholder="Job Description"
            />

            <button className="btn btn-success w-100 mt-2" type="submit">
              Update Job
            </button>

            {success && <p className="text-success mt-3">{success}</p>}
            {error && <p className="text-danger mt-3">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditJob;
