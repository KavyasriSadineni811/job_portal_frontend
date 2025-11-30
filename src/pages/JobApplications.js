import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getApplicationsByJob, updateApplicationStatus } from "../services/api";

const JobApplications = () => {
  const { jobId } = useParams(); // must match the route param
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
    // eslint-disable-next-line
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await getApplicationsByJob(jobId);
      setApplications(res.data.applications || []);
    } catch (err) {
      console.error("Error loading applications:", err);
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (appId, status) => {
    try {
      await updateApplicationStatus(appId, status);
      fetchApplications();
    } catch (err) {
      console.error("Status update failed:", err);
      alert(err.response?.data?.message || "Status update failed");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h2>Applications for This Job</h2>
      <hr />

      {loading ? (
        <p>Loading...</p>
      ) : applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Email</th>
              <th>Applied On</th>
              <th>Resume</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>{app.userId?.username}</td>
                <td>{app.userId?.email}</td>
                <td>{new Date(app.createdAt).toLocaleString()}</td>
                <td>
                  {app.resume ? (
                    <a
                      href={`http://localhost:5000/uploads/${app.resume}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download
                    </a>
                  ) : (
                    "No resume"
                  )}
                </td>
                <td>
                  <span
                    className={`badge ${
                      app.status === "approved"
                        ? "bg-success"
                        : app.status === "rejected"
                        ? "bg-danger"
                        : "bg-secondary"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>

                <td>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => changeStatus(app._id, "approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => changeStatus(app._id, "rejected")}
                    >
                      Reject
                    </button>

                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => changeStatus(app._id, "pending")}
                    >
                      Reset
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default JobApplications;
