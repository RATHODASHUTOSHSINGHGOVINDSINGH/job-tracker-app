import { useState,useMemo } from 'react'
import StatsGrid from './StatsGrid'
 import { useJobs } from './context/JobContext'
import JobTable from './JobTable'
 import { useNavigate } from 'react-router'
import FilterBar from './FilterBar'
 export default function Dashboard() {
 const {jobs,deleteJob} = useJobs()
 const navigate = useNavigate()
const [search,setSearch]= useState("")
const [status, setStatus] = useState("All")
const [sortjob, setSortJob] = useState("Date Applied (Newest)") 
const [editingJob, setEditingJob] = useState(null);
  

const filteredJobs = useMemo(() => {
   return [...jobs]
    .filter(job => {
      const searchjobs =
        (job.company?.toLowerCase().includes(search.toLowerCase()) || false) ||
        (job.role?.toLowerCase().includes(search.toLowerCase()) || false);

      const filterbystatus =
        status === "All" ? true : job.status === status;

      return searchjobs && filterbystatus;
    })
    .sort((a, b) => {
      if (sortjob === "Date Applied (Newest)") {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
      }
      if (sortjob === "Date Applied (Oldest)") {
        return new Date(a.appliedDate) - new Date(b.appliedDate);
      }
      if (sortjob === "Job Title (A-Z)") {
        return a.role.localeCompare(b.role);
      }
      if (sortjob === "Job Title (Z-A)") {
        return b.role.localeCompare(a.role);
      }
      return 0;
    });
}, [jobs, search, status, sortjob]);

  
 
 
 const handleEditJob = (job) => {
   setEditingJob(job)
  navigate(`/edit-job/${job._id}`);
}

 
 

  return (
    <>
   
      <StatsGrid jobs={jobs}/>
      <FilterBar onAddJob={() => navigate("/add-job")}
       search={search} setSearch={setSearch} 
        setSortJob={setSortJob} sortjob={sortjob}
      status={status} setStatus={setStatus}/>
      <JobTable jobs={filteredJobs} onEdit={handleEditJob} onDelete={deleteJob}/>
    

 
 
    </>
  )
}

 
