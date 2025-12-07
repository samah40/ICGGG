import React from "react";
import { Mail, Lock, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SidebarInfluencer from "./SidebarInfluencer";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useInfluencerSetup } from "~/contexts/InfluencerSetupContext";

export default function AccountSetupInfluencer() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useInfluencerSetup();

  interface FormValues {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
  }

  const formik = useFormik<FormValues>({
    initialValues: {
      email: formData.email || "",
      username: formData.name || "",
      password: formData.password || "",
      confirmPassword: "",
      terms: false,
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      email: Yup.string()
        .required("Email is required.")
        .email("Please enter a valid email."),
      username: Yup.string()
        .required("Username is required.")
        .min(3, "Username must be at least 3 characters."),
      password: Yup.string()
        .required("Password is required.")
        .min(8, "Password must be at least 8 characters.")
        .matches(
          /[A-Z]/,
          "Password must contain at least one uppercase letter.",
        )
        .matches(
          /[a-z]/,
          "Password must contain at least one lowercase letter.",
        )
        .matches(/[0-9]/, "Password must contain at least one number.")
        .matches(
          /[!@#$%^&*(),.?":{}|<>]/,
          "Password must contain at least one special character.",
        ),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required."),
      terms: Yup.boolean().oneOf(
        [true],
        "You must agree to the terms and conditions.",
      ),
    }),
    onSubmit: (values) => {
      console.log(values);
      // Update context with account setup data
      updateFormData({
        email: values.email,
        name: values.username,
        password: values.password,
      });
      navigate("/InfluencerInformation");
    },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <SidebarInfluencer />

      {/* Main content */}
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 w-full max-w-md">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center text-gray-900">
            Account Setup
          </h2>

          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* Email */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <Mail className="text-gray-400" size={20} />
                <input
                  type="text"
                  name="email"
                  placeholder="Email or Mobile number"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Username */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <div className="w-5 h-5 flex items-center justify-center rounded-full bg-yellow-400">
                  <Info className="text-white w-4 h-4" />
                </div>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.touched.username && formik.errors.username && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.username}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <Lock className="text-gray-400" size={20} />
                <input
                  type="password"
                  name="password"
                  placeholder="Password*"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <Lock className="text-gray-400" size={20} />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.touched.confirmPassword &&
                formik.errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.confirmPassword}
                  </p>
                )}
            </div>

            {/* Terms Checkbox */}
            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="terms"
                  className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded"
                  checked={formik.values.terms}
                  onChange={formik.handleChange}
                />
                <span className="text-gray-900 text-sm md:text-base">
                  Agree to{" "}
                  <a className="text-blue-900 underline" href="#">
                    Terms and Conditions
                  </a>{" "}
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
              className="w-full mt-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base"
            >
              Next
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
