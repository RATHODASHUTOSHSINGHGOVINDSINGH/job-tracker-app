import { createContext, useContext, useState, useEffect } from "react";

const JobsContext = createContext(null);

export const JobsProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);

  const normalizeJob = (job) => {
    const normalizeDate = (date) => (date ? date.split("T")[0] : "");

    return {
      ...job,
      appliedDate: normalizeDate(job.appliedDate),
      followUp: normalizeDate(job.followUp),
    };
  };

  const fetchJobs = async () => {
    const res = await fetch("http://localhost:5000/api/jobs");
    const data = await res.json();
    setJobs(data.map(normalizeJob));
  };

  const addJob = async (job) => {
    const res = await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });

    const newJob = await res.json();
    setJobs((prev) => [...prev, normalizeJob(newJob)]);
  };

  const updateJob = async (id, updatedJob) => {
    const res = await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedJob),
    });

    const updated = await res.json();

    setJobs((prev) =>
      prev.map((job) => (job._id === id ? normalizeJob(updated) : job))
    );
  };

  const deleteJob = async (id) => {
    await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: "DELETE",
    });

    setJobs((prev) => prev.filter((job) => job._id !== id));
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <JobsContext
      value={{
        jobs,
        fetchJobs,
        addJob,
        updateJob,
        deleteJob,
      }}
    >
      {children}
    </JobsContext>
  );
};

export const useJobs = () => useContext(JobsContext);