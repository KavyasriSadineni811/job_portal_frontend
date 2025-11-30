import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getJobDetails } from "../services/api";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await getJobDetails(id);
        setJob(res.data.job);
      } catch (err) {
        setError("Failed to load job details");
      }
    };
    fetchJob();
  }, [id]);

  if (!job) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div style={{ maxWidth: 800, margin: "24px auto" }}>
      <div className="card shadow-sm p-4">
        <h2>{job.title}</h2>
        <h5 className="text-muted">{job.company}</h5>

        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Salary:</strong> {job.salary || "Not mentioned"}</p>

        <hr />

        <h4>Description</h4>
        <p>{job.description}</p>

        {/* ✅ Correct Apply button that redirects with jobId */}
        <button
          className="btn btn-primary w-100 mt-3"
          onClick={() =>
            navigate("/apply", { state: { jobId: job._id } })
          }
        >
          Apply Now
        </button>

        {error && <p className="text-danger mt-3">{error}</p>}
      </div>
    </div>
  );
};

export default JobDetails;
