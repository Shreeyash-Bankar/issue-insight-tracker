import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../utils/axios";
import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [serverError, setServerError] = useState("");

  const validate = () => {
    let isValid = true;
    const emailRegex = /^\S+@\S+\.\S+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{7,}$/;
    const newErrors = { email: "", password: "" };

    if (email.trim() === "") {
      newErrors.email = "Email Required";
      isValid = false;
    } else if (!email.match(emailRegex)) {
      newErrors.email = "Enter a valid email";
      isValid = false;
    } else if (password.trim() === "") {
      newErrors.password = "Password Required";
      isValid = false;
    } else if (!password.match(passwordRegex)) {
      newErrors.password =
        "Password must be at least 7 characters and include uppercase, lowercase, and a number.";
      isValid = false;
    }

    setErrors(newErrors);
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

  const handleSubmit = async () => {
    if (validate()) {
      try {
        const response = await api.post("/login", { email, password });
        setUser(response.data.user);
        const role = response.data.user.role;

        if (role === "admin") navigate("/admin");
        else if (role === "maintainer") navigate("/maintainer");
        else navigate("/reporter");
      } catch (error) {
        setServerError(error.response?.data?.message || "Login failed");
        setEmail("");
        setPassword("");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Log into your account
        </h1>
        {serverError && (
          <p className="text-red-600 text-sm mb-4 text-center">{serverError}</p>
        )}
        <div className="mb-6">
          <GoogleLogin
            onSuccess={handleGoogleAuth}
            onError={() => alert("Google sign-in failed")}
            text="signin_with"
            theme="outline"
            size="large"
          />
        </div>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-gray-500 text-sm">or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Johndoe@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
