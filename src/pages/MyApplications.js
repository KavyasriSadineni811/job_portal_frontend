// client/src/pages/MyApplications.js
import React, { useEffect, useState } from "react";
import { getMyApplications } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

const MyApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await getMyApplications();

      const data = res.data;
      const list = data.applications ?? data.applicationList ?? data;

      setApplications(list || []);
    } catch (err) {
      console.error("Failed to load applications:", err);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-4" style={{ maxWidth: 900, margin: "0 auto" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>My Applications</h3>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      {loading ? (
        <div className="text-center p-4">Loading your applications...</div>
      ) : applications.length === 0 ? (
        <div className="text-center p-4">
          You have not applied to any jobs yet.
        </div>
      ) : (
        <div className="list-group">
          {applications.map((app) => {
            const job = app.jobId || app.job || app.jobDetail || {};

            return (
              <div
                key={app._id || app.id}
                className="list-group-item mb-2 shadow-sm"
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="mb-1">{job.title || "Unknown Job"}</h5>
                    <p className="mb-1 text-muted">
                      {job.company || ""} • {job.location || ""}
                    </p>

                    <p className="mb-1">
                      {job.description
                        ? job.description.slice(0, 120) +
                          (job.description.length > 120 ? "..." : "")
                        : ""}
                    </p>

                    <small className="text-muted">
                      Applied on:{" "}
                      {new Date(app.createdAt || Date.now()).toLocaleString()}
                    </small>

                    <div>
                      <small>
                        Status: <strong>{app.status || "Pending"}</strong>
                      </small>
                    </div>
                  </div>

                  <div
                    className="d-flex flex-column gap-2 ms-3"
                    style={{ minWidth: 150 }}
                  >
                    <Link
                      to={`/job/${job._id || job.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      View Job
                    </Link>

                    {app.resume && (
                      <a
                         href={`http://localhost:5000/uploads/resumes/${app.resume}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline-secondary btn-sm"
                      >
                        View Resume
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
