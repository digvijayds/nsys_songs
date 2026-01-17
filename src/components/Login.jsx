import React from "react";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import loginImage from "../assets/image.png";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  console.log("NSYS")

  const onSubmit = async (data) => {
    // console.log("Login Data Submitted:", data);
    try {
      const response = await axios.post("https://api.nirmalanjali.com/api/admin ", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      

      if (response.status === 200 || response.status === 201) {
        const { success, result, msg, id} = response.data;

        if (success && result?.token) {
          // console.log("Login Success:", response.data);
          // Store value in sessionStorage
          sessionStorage.setItem("value", "true");
          sessionStorage.setItem("token", result.token);

          
          alert("Login successful! Redirecting to profile...");
          navigate("/admin", { state: { id } }); // Pass id to the Profile page

        } else {
          // console.error("Login Failed:", msg);
          alert("Login failed. Please check your credentials and try again.");
        }
      } else {
        // console.error("Unexpected Response:", response.statusText);
        alert("An unexpected error occurred. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert(error.response?.data?.msg || "An error occurred. Please try again.");
    }

  };
  

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <div className="flex justify-center mb-4">
          <img src={loginImage} alt="Login Header" className="w-60 h-20" />
        </div>
        <h2 className="mb-4 text-2xl font-bold text-center text-gray-700">Admin Login</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block mb-1 text-lg font-medium text-gray-600"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              className={`w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.email ? "border-red-500" : ""
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="mb-4">
            <label
              htmlFor="password"
              className="block mb-1 text-lg font-medium text-gray-600"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long",
                },
              })}
              className={`w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                errors.password ? "border-red-500" : ""
              }`}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full px-3 py-2 text-white bg-purple-500 rounded-lg hover:bg-purple-600"
          >
            Login
          </button>
        </form>
        
      </div>
    </div>
  );
};

export default LoginForm;
