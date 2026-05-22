import { useState } from 'react'
import Navbar from './Components/Navbar'
import StatsGrid from './Components/StatsGrid'
import FilterBar from './Components/FilterBar'
import Footer from './Components/Footer'
import JobTable from './Components/JobTable'
import JobForm from './Components/JobForm'

function App() {
  const [jobs, setJobs] = useState([])
const [search,setSearch]= useState("")
const [status, setStatus] = useState("All")
const [sortjob, setSortJob] = useState("Date Applied (Newest)")
const [view, setView] = useState("list") // "list" | "add"
const [selectedJob, setSelectedJob] = useState(null);

 function handleAdd(job) {
  const newJob = { ...job, id: Date.now() };
  setJobs(prev => [newJob, ...prev]);
  setView("list");
}

function handleDelete(id) {
  setJobs(prev => prev.filter(job => job.id !== id));
}

function handleEdit(job) {
  setSelectedJob(job);
  setView("edit");
}

function handleUpdate(updatedJob) {
  setJobs(prev =>
    prev.map(job =>
      job.id === selectedJob.id ? { ...job, ...updatedJob } : job
    )
  );
  setView("list");
  setSelectedJob(null);
}

  return (
    <>
      <Navbar />

{view === "list" && (
  <>
    <StatsGrid jobs={jobs} />

    <FilterBar
      onAddJob={() => setView("add")}
      status={status}
      setStatus={setStatus}
      sortjob={sortjob}
      setSortJob={setSortJob}
      search={search}
      setSearch={setSearch}
    />

    {/* <JobTable jobs={jobs} /> */}
  </>
)}

 {view === "list" && (
  <JobTable
    jobs={jobs}
    onDelete={handleDelete}
    onEdit={handleEdit}
  />
)}

{view === "add" && (
  <JobForm
    onSave={handleAdd}
    onCancel={() => setView("list")}
  />
)}
 

{view === "edit" && (
  <JobForm
    initialData={selectedJob}
    onSave={handleUpdate}
    onCancel={() => setView("list")}
  />
)}

<Footer />
    </>
  )
}

export default App

import React from 'react';

const JobTable = ({ jobs,onEdit,onDelete }) => {
  return (
    <div className='max-w-4xl p-4 shadow-sm mx-auto'>
      <h2 className="text-lg text-center font-semibold mb-2">📋 Job List</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              {["Company", "Role", "Status", "Applied", "Follow-up", "Action"].map((head) => (
                <th
                  key={head}
                  className="px-4 py-2 text-left text-gray-700 font-medium text-sm"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {(!jobs || jobs.length === 0) ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  No jobs added yet. Click "Add Job" to get started.
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr
                  key={job.id}
                  className={`hover:bg-gray-50 transition-colors duration-150 ${
                    job.status === "Rejected" ? "text-red-500" :
                    job.status === "Applied" ? "text-blue-600" :
                    job.status === "Interview" ? "text-yellow-600" :
                    job.status === "Offer" ? "text-green-600" : "text-gray-700"
                  }`}
                >
                  <td className="px-4 py-2">{job.company}</td>
                  <td className="px-4 py-2">{job.role}</td>
                  <td className="px-4 py-2 font-semibold">{job.status}</td>
                  <td className="px-4 py-2">{job.appliedDate}</td>
                  <td className="px-4 py-2">{job.followUp}</td>
                  <td className="px-4 py-2 flex gap-2">
           <button onClick={() => onEdit(job)}>Edit</button>
<button onClick={() => onDelete(job.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobTable;
 import { useState } from "react";

export default function JobForm({ onSave, onCancel, initialData = {} }) {
  const [formData, setFormData] = useState({
    company: initialData.company || "",
    role: initialData.role || "",
    status: initialData.status || "",
    appliedDate: initialData.appliedDate || "",
    followUp: initialData.followUp || "",
    notes: initialData.notes || "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // basic validation
    if (!formData.company || !formData.role || !formData.status) {
      alert("Please fill required fields");
      return;
    }

    onSave(formData);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start p-4 sm:p-6">
      <div className="w-full max-w-lg bg-white p-5 sm:p-6 rounded-xl shadow-md">
        
        <h2 className="text-xl sm:text-2xl font-semibold mb-5">
          {initialData?.company ? "Edit Job" : "Add Job"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Company */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Company *</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Role */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Role *</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Status */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Status *</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="" disabled>Select Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">Applied Date</label>
              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                className="border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm mb-1">Follow-up</label>
              <input
                type="date"
                name="followUp"
                value={formData.followUp}
                onChange={handleChange}
                className="border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col">
            <label className="text-sm mb-1">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              className="border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto px-4 py-2 border rounded-md"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Save Job
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}