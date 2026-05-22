import React from 'react';

const FilterBar = ({ onAddJob,search,setSearch,setStatus,status,setSortJob,sortjob, }) => {
  return (
    <div className="p-4">
      <div className="flex justify-between flex-wrap  mx-auto max-w-2xl shadow p-2  gap-6 ">
        {/* Search input */}
        <input
          type="text"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="🔍 Search jobs..."
          className="border rounded sm:w-auto p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 "
        />

        {/* Status dropdown */}
        <select className="border rounded " value={status} onChange={(e)=>setStatus(e.target.value)}>
          <option value="All">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Offer">Offer</option>
        </select>

        {/* Sort dropdown */}
        <select className="border rounded   " value={sortjob} onChange={(e)=>setSortJob(e.target.value)}>
          <option value="Date Applied (Newest)">Date Applied (Newest)</option>
          <option value="Date Applied (Oldest)">Date Applied (Oldest)</option>
          <option value="Job Title (A-Z)">Job Title (A-Z)</option>
          <option value="Job Title (Z-A)">Job Title (Z-A)</option>
        </select>

        {/* Add Job Button */}
        <button
           onClick={onAddJob}
          className="bg-green-400 hover:bg-green-600 text-white px-4 py-2 rounded "
        >
          + Add Job
        </button>
      </div>
    </div>
  );
};

export default FilterBar;