import { useState } from "react";
import api from "../../utils/axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { GoogleLogin } from "@react-oauth/google";

const Signup = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [serverError, setServerError] = useState("");

  const validateInputs = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", password: "" };
    const emailRegex = /^\S+@\S+\.\S+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$/;

    if (name.trim() === "") {
      newErrors.name = "Name is Required";
      isValid = false;
    }

    if (email.trim() === "") {
      newErrors.email = "Email is Required";
      isValid = false;
    } else if (!email.match(emailRegex)) {
      newErrors.email = "Enter valid email address";
      isValid = false;
    }

    if (password.trim() === "") {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (!password.match(passwordRegex)) {
      newErrors.password =
        "Password must be at least 7 characters and include uppercase, lowercase, and a number.";
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleGoogleAuth = async (credentialResponse) => {
    try {
      const response = await api.post("/auth/google", {
        token: credentialResponse.credential,
      });

      setUser(response.data.user);
      const role = response.data.user.role;

      if (role === "admin") navigate("/admin");
      else if (role === "maintainer") navigate("/maintainer");
      else navigate("/reporter");
    } catch (error) {
      alert("Google Authentication Failed. Please try again");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateInputs()) {
      try {
        const response = await api.post("/register", {
          name,
          email,
          password,
        });

        setUser(response.data.user);
        const role = response.data.user.role;

        if (role === "admin") navigate("/admin");
        else if (role === "maintainer") navigate("/maintainer");
        else navigate("/reporter");

        setName("");
        setEmail("");
        setPassword("");
      } catch (error) {
        setServerError(error.response?.data?.error || "Something went wrong");
        console.log("Server error", error.response?.data);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      <div className="text-3xl font-semibold mt-6 mb-4">
        Issue and Insight Tracker
      </div>

      <div className="flex justify-center items-center flex-1 w-full px-4">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
          <p className="text-xl font-semibold mb-6 text-center">
            Create Account
          </p>
          {serverError && (
            <p className="text-red-600 text-sm mb-4 text-center">
              {serverError}
            </p>
          )}
          <div className="mb-6">
            <GoogleLogin
              onSuccess={handleGoogleAuth}
              onError={() => alert("Google sign-in failed")}
              text="signup_with"
              theme="outline"
              size="large"
            />
          </div>

          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-gray-500 text-sm">or</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {error.name && (
            <p className="text-red-500 text-sm mt-1">{error.name}</p>
          )}

          <label className="block font-medium mt-4 mb-1">Email</label>
          <input
            type="text"
            placeholder="Johndoe@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {error.email && (
            <p className="text-red-500 text-sm mt-1">{error.email}</p>
          )}

          <label className="block font-medium mt-4 mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {error.password && (
            <p className="text-red-500 text-sm mt-1">{error.password}</p>
          )}

          <button
            onClick={handleSubmit}
            className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-medium"
          >
            Create Account
          </button>

          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
