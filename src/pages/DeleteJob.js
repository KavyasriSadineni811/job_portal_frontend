// src/pages/DeleteJob.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { deleteJob } from "../services/api";

const DeleteJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const doDelete = async () => {
      if (!window.confirm("Are you sure you want to delete this job?")) {
        navigate("/dashboard");
        return;
      }
      try {
        await deleteJob(id);
        navigate("/dashboard");
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Delete failed");
        setLoading(false);
      }
    };
    doDelete();
  }, [id, navigate]);

  if (loading) return <div className="p-4">Deleting...</div>;

  return (
    <div className="p-4">
      {error ? <div className="text-danger">{error}</div> : <div>Done</div>}
    </div>
  );
};

export default DeleteJob;