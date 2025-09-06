import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { BASE_URL } from "../utils";
import "react-toastify/dist/ReactToastify.css";

const SignupForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      newErrors.email("Invalid email format");
      return;
    }
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
    if (!passwordRegex.test(password)) {
      newErrors.password(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character"
      );
      return;
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword("Passords don't match");
      return;
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const formData = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      password: password,
    };
    try {
      const res = await fetch(`${BASE_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup Failed");

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Signup successful!", {
        position: "top-center",
        autoClose: 3000,
      });

      navigate("/task");
    } catch (err) {
      toast.error("Signup error: " + err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen  bg-amber-100">
      <div className=" bg-white rounded-2xl shadow-2xl w-full p-6 max-w-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-black mb-3">
          Create an Account
        </h1>
        <p className="text-black mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-black font-bold hover:underline">
            Login
          </a>
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-black">
              First name
            </label>
            <input
              type="text"
              className="mt-1 w-full px-3 py-2 border rounded-lg "
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Enter first name"
              required
            />
            {errors.firstName && (
              <p className="text-red-500">{errors.firstName}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-black">
              Last name
            </label>
            <input
              type="text"
              className="mt-1 w-full px-3 py-2 border rounded-lg "
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Enter last name"
              required
            />
            {errors.lastName && (
              <p className="text-red-500">{errors.lastName}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-black">
              Email
            </label>
            <input
              type="text"
              className="mt-1 w-full px-3 py-2 border rounded-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />{" "}
            {errors.email && <p className="text-red-500">{errors.email}</p>}
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-black">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              className="mt-1 w-full px-3 py-2 border rounded-lg"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center text-black"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-black">
              Confirm password
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              className="mt-1 w-full px-3 py-2 border rounded-lg"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center text-black"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-amber-200 hover:bg-amber-500 text-black rounded-lg shadow-md font-medium"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupForm;
