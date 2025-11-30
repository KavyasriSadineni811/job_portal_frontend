import React, { useEffect, useState } from "react";
import { getJobs, deleteJob } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role"); // 'admin' or 'user'
  const userId = localStorage.getItem("userId");

  // Filters
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [minSalary, setMinSalary] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (params = {}) => {
    try {
      setLoading(true);
      const res = await getJobs(params);

      const data = res.data;
      const list = Array.isArray(data) ? data : data.jobs ?? data;

      setJobs(list || []);
    } catch (err) {
      console.error("Failed to load jobs:", err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (search) params.search = search;
    if (location) params.location = location;
    if (minSalary) params.minSalary = minSalary;

    fetchJobs(params);
  };

  const handleReset = () => {
    setSearch("");
    setLocation("");
    setMinSalary("");
    fetchJobs({});
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await deleteJob(jobId);
      fetchJobs({
        ...(search && { search }),
        ...(location && { location }),
        ...(minSalary && { minSalary }),
      });
    } catch (err) {
      console.error("Delete failed:", err);
      alert(err.response?.data?.message || "Failed to delete job");
    }
  };

  return (
    <div className="my-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Welcome to Dashboard {username ? `, ${username}` : ""}</h3>

        <div className="d-flex gap-2">
          <button onClick={() => navigate("/my-applications")} className="btn btn-info">
            My Applications
          </button>

          <Link to="/create-job" className="btn btn-success">
            Create Job
          </Link>
        </div>
      </div>

      {/* Filters */}
      <form className="mb-3" onSubmit={handleSearch}>
        <div className="row g-2 align-items-center">
          <div className="col-md-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-control"
              placeholder="Search job title..."
            />
          </div>
          <div className="col-md-3">
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="form-control"
              placeholder="Location..."
            />
          </div>
          <div className="col-md-3">
            <input
              value={minSalary}
              onChange={(e) => setMinSalary(e.target.value)}
              className="form-control"
              placeholder="Min salary..."
            />
          </div>
          <div className="col-md-2 d-flex gap-2">
            <button className="btn btn-primary" type="submit">Search</button>
            <button type="button" className="btn btn-light" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      </form>

      {/* Job Cards */}
      {loading ? (
        <div className="text-center p-4">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div className="text-center p-4">No jobs found.</div>
      ) : (
        <div className="row">
          {jobs.map((job) => (
            <div key={job._id || job.id} className="col-md-6 mb-3">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <div>
                    <h5 className="card-title">{job.title}</h5>
                    <h6 className="text-muted">
                      {job.company} — {job.location}
                    </h6>

                    <p>
                      {(job.description || "").slice(0, 130)}
                      {(job.description?.length ?? 0) > 130 ? "..." : ""}
                    </p>

                    <small className="text-muted">
                      Salary: {job.salary || "Not Specified"}
                    </small>
                  </div>

                  <div className="mt-auto d-grid gap-2">
                    <button
                      className="btn btn-primary"
                      onClick={() =>
                        navigate("/apply", { state: { jobId: job._id || job.id } })
                      }
                    >
                      Apply
                    </button>

                    <button
                      className="btn btn-outline-primary"
                      onClick={() => navigate(`/job/${job._id || job.id}`)}
                    >
                      View Details
                    </button>

                    {/* Admin or Job Creator Controls */}
                    {(role === "admin" || job.createdBy === userId) && (
                      <>
                        <button
                          className="btn btn-warning"
                          onClick={() => navigate(`/job/${job._id || job.id}/applications`)}
                        >
                          View Applications
                        </button>

                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-secondary w-50"
                            onClick={() => navigate(`/edit-job/${job._id || job.id}`)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger w-50"
                            onClick={() => handleDelete(job._id || job.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
