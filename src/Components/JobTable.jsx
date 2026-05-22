import React from 'react';

const JobTable = ({ jobs,onEdit,onDelete }) => {
  return (
    <div className='max-w-4xl p-4 shadow-sm mx-auto'>
      <h2 className="text-lg text-center font-semibold mb-2">📋 Job List</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              {["Company", "Role", "Status", "Applied", "Follow-up","Notes", "Action"].map((head) => (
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
                  key={job._id}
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
                  <td className="px-4 py-2"><td>{job.followUp}</td></td>
                     <td className="px-4 py-2"><td>{job.notes}</td></td>
                  <td className="px-4 py-2 flex gap-2">
           <button onClick={() => onEdit(job)}>Edit</button>
<button onClick={() => onDelete(job._id)}>Delete</button>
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