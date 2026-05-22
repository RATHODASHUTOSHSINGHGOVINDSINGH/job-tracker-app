 import { useState } from "react";
 

export default function JobForm({ onSave, onCancel, initialData = {} }) {
const [formData, setFormData] = useState({
  company: initialData.company || "",
  role: initialData.role || "",
  status: initialData.status || "",
  appliedDate: initialData.appliedDate,
  followUp: initialData.followUp,
  notes: initialData.notes || "",
});



    const validateCompany = (value) => {
     if(!value) {
      return "Company is required"
     }
     return ""
  };
  const validateRole = (value) => {
     if(!value) {
      return "Role is required"
     }
     return ""
  };
  const validateStatus = (value) => {
       if(!value) {
      return "Status is required"
     }
     return ""
  };
  const errors = {
     company: validateCompany(formData.company),
    role:  validateRole(formData.role),
    status: validateStatus(formData.status)
  }
 
  
  
  

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
     if(Object.values(errors).some((err)=>err !== "")) return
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
{
  errors.company && (
    <p className="text-sm text-red-500">{errors.company}</p>
  )
}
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
          {
  errors.role && (
    <p className="text-sm text-red-500">{errors.role}</p>
  )
}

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
{
  errors.status && (
    <p className="text-sm text-red-500">{errors.status}</p>
  )
}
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