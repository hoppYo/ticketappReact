import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaUser,
  FaLock,
  FaSignInAlt,
  FaUserPlus,
  FaHome,
} from "react-icons/fa";

const MODES = {
  login: "Login",
  signup: "Sign Up",
};

export default function AuthPage() {
  const { mode } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = "Username is required.";
    if (!form.password.trim()) errs.password = "Password is required.";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error("Please fix the errors in the form.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "login") {
        // Simulate login
        if (form.username === "testuser" && form.password === "testpass") {
          localStorage.setItem("ticketapp_session", "valid");
          toast.success("Login successful!");
          navigate("/dashboard");
        } else {
          toast.error("Invalid credentials.");
        }
      } else {
        // Simulate signup
        localStorage.setItem("ticketapp_session", "valid");
        toast.success("Signup successful!");
        navigate("/dashboard");
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-[1440px] mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md flex flex-col items-center">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-4 flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg shadow hover:bg-indigo-200 transition font-semibold"
        >
          <FaHome className="text-xl" /> Home
        </button>
        <h2 className="text-2xl font-bold mb-6 text-indigo-700 text-center">
          {MODES[mode] || "Login"}
        </h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 w-full flex flex-col items-center"
        >
          <div className="w-full flex flex-col items-center">
            <label className="block text-sm font-medium text-gray-700 text-center w-3/4">
              Username
            </label>
            <input
              name="username"
              type="text"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
              className={`mt-1 block rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 w-3/4 mx-auto text-center ${
                errors.username ? "border-red-500" : ""
              }`}
              style={{ maxWidth: "260px" }}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1 w-3/4 text-center">
                {errors.username}
              </p>
            )}
          </div>
          <div className="w-full flex flex-col items-center">
            <label className="block text-sm font-medium text-gray-700 text-center w-3/4">
              Password
            </label>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className={`mt-1 block rounded-md border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 w-3/4 mx-auto text-center ${
                errors.password ? "border-red-500" : ""
              }`}
              style={{ maxWidth: "260px" }}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 w-3/4 text-center">
                {errors.password}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-3/4 mx-auto py-2 px-4 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition disabled:opacity-50 text-center"
            style={{ maxWidth: "260px" }}
          >
            {loading ? "Processing..." : MODES[mode] || "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
