import { ChevronLeft, Eye, EyeOff } from "lucide-react";
import client from "~/components/images/client .png";
import icons from "~/components/images/icons.png";
import rocket from "~/components/images/noto_rocket.svg";
import google from "~/components/images/devicon_google.svg";
import { Link, useNavigate } from "react-router";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { authApi, setAuthToken, setUserId } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  interface FormValues {
    email: string;
    password: string;
  }
  const initialValues = {
    email: "",
    password: "",
  };
  const validationSchema: Yup.ObjectSchema<FormValues> = Yup.object({
    email: Yup.string().required("Email is required"),

    password: Yup.string().required("Password is required"),
  });
  const formik = useFormik<FormValues>({
    initialValues,
    onSubmit: async (values) => {
      setIsLoading(true);
      setLoginError("");

      try {
        // Call the login API
        const response = await authApi.login({
          email: values.email,
          password: values.password,
        });

        // Store the authentication token
        setAuthToken(response.token);
        setUserId(response.user.id);

        // Store user data in localStorage
        localStorage.setItem("user_data", JSON.stringify(response.user));

        // Navigate to home page and reload to update header
        window.location.href = "/";
      } catch (error: any) {
        console.error("Login error:", error);

        // Handle different error scenarios
        if (error?.error) {
          setLoginError(error.error);
        } else if (error?.message) {
          setLoginError(error.message);
        } else {
          setLoginError("An error occurred during login. Please try again.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    validationSchema,
  });
  return (
    <div className="min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        {/* Form Side */}
        <div className="flex flex-col px-6 md:px-16 bg-white items-start justify-center">
          <div className="w-full max-w-md">
            {/* Logo */}
            <Link to="/">
              <div className="flex gap-2 items-center mb-12 cursor-pointer">
                <ChevronLeft className="text-gray-800 w-6 h-6" />
                <h1 className="text-4xl font-bold text-gray-900 italic">
                  Lo
                  <span className="bg-gradient-to-r from-[#FF057C] to-[#FFAE3A] bg-clip-text text-transparent">
                    g
                  </span>
                  o
                </h1>
              </div>
            </Link>

            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-gray-900 flex items-center gap-3 mb-2">
                Welcome Aboard
                <span className="text-3xl">🚀</span>
              </h2>
              <p className="text-gray-600 text-lg">let's get you logged in .</p>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={formik.handleSubmit}>
              <div>
                <input
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  type="text"
                  placeholder="Email or username or mobile number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-gray-800 bg-white placeholder-gray-400"
                />
                {formik.errors.email && formik.touched.email ? (
                  <div className="mt-2 text-sm text-red-600" role="alert">
                    {formik.errors.email}
                  </div>
                ) : (
                  ""
                )}
              </div>

              {/* Password Field with Toggle Visibility */}
              <div>
                <div className="relative">
                  <input
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-gray-800 bg-white placeholder-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {formik.errors.password && formik.touched.password ? (
                  <div className="mt-2 text-sm text-red-600" role="alert">
                    {formik.errors.password}
                  </div>
                ) : (
                  ""
                )}
              </div>

              <div className="flex justify-end text-sm pt-1">
                <Link
                  to="/forgetPassword"
                  className="text-gray-500 hover:text-gray-700 underline underline-offset-2"
                >
                  Forget password ?
                </Link>
              </div>

              {/* Login Error Message */}
              {loginError && (
                <div
                  className="p-3 text-sm text-red-700 rounded-lg bg-red-50 border border-red-200"
                  role="alert"
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white py-3.5 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg mt-6"
              >
                {isLoading ? "Logging in..." : "Log in"}
              </button>

              <p className="text-gray-600 text-center mt-4">
                Don't have an account?{" "}
                <Link
                  to="/AccountSetup"
                  className="text-gray-900 font-semibold underline underline-offset-2 hover:text-pink-600 transition"
                >
                  Sign up
                </Link>
              </p>

              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  Or Log in with
                </span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              <button
                type="button"
                className="w-full bg-gray-50 border border-gray-300 p-3.5 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-all"
              >
                <img src={google} alt="google" className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>

        {/* Illustration Side */}
        <div className="relative hidden md:flex bg-gradient-to-br from-pink-50 to-orange-50 overflow-hidden">
          {/* Diagonal Gradient Overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A]"
            style={{
              clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
            }}
          ></div>

          {/* Person Image */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-center z-10">
            <img
              src={client}
              alt="client"
              className="h-[85vh] object-contain"
            />
          </div>

          {/* Social Icons */}
          <div className="absolute top-1/4 left-1/4 z-20">
            <img
              src={icons}
              alt="social icons"
              className="w-32 h-32 object-contain opacity-90"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
