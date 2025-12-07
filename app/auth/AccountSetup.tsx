import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User, ChevronLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authApi, setAuthToken, setUserId } from "~/services/api";
import { useBrandSetup } from "~/contexts/BrandSetupContext";
import { toast } from "react-toastify";

export default function AccountSetup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { updateFormData } = useBrandSetup();

  interface FormValues {
    name: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
  }
  const initialValues = {
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    confirmPassword: "",
    terms: false,
  };
  const validationSchema: Yup.ObjectSchema<FormValues> = Yup.object({
    name: Yup.string()
      .required("Name is required.")
      .min(3, "Name must be at least 3 characters."),

    email: Yup.string()
      .required("Email is required.")
      .email("Please enter a valid email address."),

    password: Yup.string()
      .required("Password is required.")
      .min(8, "Your password must be at least 8 characters long.")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .matches(/[0-9]/, "Password must contain at least one number.")
      .matches(
        /[@$!%*?&#]/,
        "Password must contain at least one special character.",
      ),
    phoneNumber: Yup.string()
      .required("Phone number is required.")
      .min(10, "Phone number must be at least 10 digits.")
      .test("is-number", "Phone number must contain only numbers.", (value) => {
        return value !== undefined && !isNaN(Number(value));
      }),

    confirmPassword: Yup.string()
      .required("Please confirm your password.")
      .oneOf(
        [Yup.ref("password")],
        "The confirmation password must match your password.",
      ),
    terms: Yup.boolean()
      .required("You must agree to the terms and conditions.")
      .oneOf([true], "You must agree to the terms and conditions."),
  });
  const formik = useFormik<FormValues>({
    initialValues,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        // Register the user
        const response = await authApi.register({
          name: values.name,
          email: values.email,
          password: values.password,
          password_confirmation: values.confirmPassword,
          phone_number: values.phoneNumber,
        });

        // Store user data in context for later use
        updateFormData({
          name: values.name,
          email: values.email,
          phoneNumber: values.phoneNumber,
          password: values.password, // Store temporarily for auto-login after verification
        });

        toast.success(
          "Account created successfully! Please verify your phone number.",
        );

        // Show OTP in development mode
        if (response.otp) {
          toast.info(`Your verification code is: ${response.otp}`, {
            autoClose: 10000, // Show for 10 seconds
          });
        }

        // Navigate to verification page
        navigate("/verification");
      } catch (error: any) {
        console.error("Registration error:", error);
        if (error.errors) {
          // Display validation errors
          Object.values(error.errors).forEach((errorMessages: any) => {
            errorMessages.forEach((msg: string) => toast.error(msg));
          });
        } else {
          toast.error(
            error.error ||
              error.message ||
              "Registration failed. Please try again.",
          );
        }
      } finally {
        setIsLoading(false);
      }
    },
    validationSchema,
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Main content */}
      <Sidebar />
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 w-full max-w-md">
          <div className="flex items-start justify-start gap-2 mb-2">
            {/* back */}
            <Link to="/">
              <ChevronLeft className="w-6 text-gray-900 h-6" />
            </Link>
            {/* title*/}
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center text-gray-900">
              Account Setup
            </h2>
          </div>

          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <User className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  type="text"
                  name="name"
                  placeholder="Full Name*"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
              </div>
              {formik.errors.name && formik.touched.name ? (
                <div className="p-4 mb-4 text-sm text-red-400 " role="alert">
                  {formik.errors.name}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <Mail className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  type="text"
                  name="email"
                  placeholder="Email*"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
              </div>
              {formik.errors.email && formik.touched.email ? (
                <div className="p-4 mb-4 text-sm text-red-400 " role="alert">
                  {formik.errors.email}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <Mail className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.phoneNumber}
                  type="text"
                  name="phoneNumber"
                  placeholder="Phone number*"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
              </div>
              {formik.errors.phoneNumber && formik.touched.phoneNumber ? (
                <div className="p-4 mb-4 text-sm text-red-400" role="alert">
                  {formik.errors.phoneNumber}
                </div>
              ) : (
                ""
              )}
            </div>

            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white relative">
                <Lock className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password*"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {formik.errors.password && formik.touched.password ? (
                <div className="p-4 mb-4 text-sm text-red-400" role="alert">
                  {formik.errors.password}
                </div>
              ) : (
                ""
              )}
            </div>

            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white relative">
                <Lock className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.confirmPassword}
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
              {formik.errors.confirmPassword &&
              formik.touched.confirmPassword ? (
                <div className="p-4 mb-4 text-sm text-red-400" role="alert">
                  {formik.errors.confirmPassword}
                </div>
              ) : (
                ""
              )}
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="terms"
                  className="w-6 h-6 text-blue-600 bg-white border-gray-300 rounded"
                  checked={formik.values.terms}
                  onChange={formik.handleChange}
                />
                <span className="text-gray-900 text-sm md:text-base">
                  Agree to{" "}
                  <Link
                    to="/terms-and-conditions"
                    className="text-blue-900 underline"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  & Privacy Terms
                </span>
              </label>
              {formik.touched.terms && formik.errors.terms && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.terms}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !formik.isValid || !formik.dirty}
              className="w-full mt-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Creating Account..." : "Next"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
