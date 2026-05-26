import { BrowserRouter as Router, Routes, Route } from "react-router";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Dashboard from "./Components/Dashboard";
import { JobsProvider } from "./Components/context/JobContext";
 import ProtectedRoutes from "./Components/ProtectedRoutes";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import JobForm from "./Components/JobForm";
import { AuthProvider } from "./Components/context/Authcontext";
import { useJobs } from "./Components/context/JobContext";
import { useNavigate } from "react-router";
import { useParams } from "react-router";
import DashboardPractice from "./Components/DashboardPractice";
function App() {
   const JobFormWrapper = () => {
  const { _id } = useParams(); 
  const { jobs, addJob, updateJob } = useJobs();
  const navigate = useNavigate();

  // If _id exists, we are EDITING. 
  // We find the job. If it's not found, we pass an empty object.
  const selectedJob = _id ? jobs.find(j => j._id === _id) : null;

  const handleSave = async (data) => {
    if (_id) {
      // Logic for EDIT
      await updateJob(_id, data);
    } else {
      // Logic for ADD
      await addJob(data);
    }
    navigate("/");
  };

  return (
    <JobForm 
      initialData={selectedJob} 
      onSave={handleSave} 
      onCancel={() => navigate("/")} 
    />
  );
};
  return (
 <AuthProvider> 
   <JobsProvider>
      <Router>
              <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
           <Route path="/" element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
<Route path="/add-job" element={<ProtectedRoutes><JobFormWrapper /></ProtectedRoutes>} />
<Route path="/edit-job/:_id" element={<ProtectedRoutes><JobFormWrapper /></ProtectedRoutes>} />
        </Routes>
       <Footer/>

      </Router>
      </JobsProvider>
     </AuthProvider>
 
 
  );
}

export default App;