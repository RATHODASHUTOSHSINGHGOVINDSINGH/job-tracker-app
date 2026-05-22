import { useState } from "react";
import { useAuth } from "./context/Authcontext";

export default function Signup() {
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await signup(formData);
      setMessage("User created successfully");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
     <div className="bg-white border mt-6 p-6 min-h-screen max-w-md mx-auto shadow-md space-y-4">
      <h2 className="text-xl font-medium text-center">Login</h2>

      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        {/* Email Field */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="email" className="text-sm font-semibold text-gray-600">
            Email Address
          </label>
          <input
            id="email"
            className="border p-2 rounded focus:outline-blue-500"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            required
          />
        </div>

        {/* Password Field */}
        <div className="flex flex-col space-y-1">
          <label htmlFor="password" const className="text-sm font-semibold text-gray-600">
            Password
          </label>
          <input
            id="password"
            className="border p-2 rounded focus:outline-blue-500"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>

        <button 
          type="submit" 
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
    </div>
  );
}