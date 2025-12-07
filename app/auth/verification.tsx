import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./brandSignup/Sidebar";
import { authApi, setAuthToken, setUserId } from "~/services/api";
import { useBrandSetup } from "~/contexts/BrandSetupContext";
import { toast } from "react-toastify";
import { Phone, ShieldCheck } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function PhoneVerification() {
  const navigate = useNavigate();
  const { formData, updateFormData } = useBrandSetup();
  const [isLoading, setIsLoading] = useState(false);

  interface FormValues {
    phone_number: string;
    verification_code: string;
  }

  const initialValues: FormValues = {
    phone_number: formData.phoneNumber || "",
    verification_code: "",
  };

  // Check if user came from registration
  useEffect(() => {
    if (!formData.phoneNumber || !formData.email) {
      toast.error("Please complete registration first");
      navigate("/AccountSetup");
    }
  }, [formData, navigate]);

  const validationSchema: Yup.ObjectSchema<FormValues> = Yup.object({
    phone_number: Yup.string()
      .required("Phone number is required.")
      .min(10, "Phone number must be at least 10 digits.")
      .test("is-number", "Phone number must contain only numbers.", (value) => {
        return value !== undefined && !isNaN(Number(value));
      }),
    verification_code: Yup.string()
      .required("Verification code is required.")
      .min(4, "Verification code must be at least 4 digits.")
      .test(
        "is-number",
        "Verification code must contain only numbers.",
        (value) => {
          return value !== undefined && !isNaN(Number(value));
        },
      ),
  });

  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        // Call verify phone API
        const response = await authApi.verifyPhone({
          phone_number: values.phone_number,
          verification_code: values.verification_code,
        });

        toast.success(response.message || "Phone verified successfully!");

        // Store token and user ID from verification response
        setAuthToken(response.token);
        setUserId(response.user.id);

        // Store user data in localStorage for header authentication
        localStorage.setItem(
          "user_data",
          JSON.stringify(response.user),
        );

        toast.success(response.message || "Phone verified and logged in successfully!");

        // Clear password from context for security
        updateFormData({
          password: undefined,
        });

        // Navigate to brand information page (or account type selection)
        navigate("/AccountType");
      } catch (error: any) {
        console.error("Phone verification error:", error);
        if (error.errors) {
          // Display validation errors
          Object.values(error.errors).forEach((errorMessages: any) => {
            errorMessages.forEach((msg: string) => toast.error(msg));
          });
        } else {
          toast.error(
            error.error ||
              error.message ||
              "Verification failed. Please check your code and try again.",
          );
        }
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 w-full max-w-md">
          {/* Title */}
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900">
              Verify Phone Number
            </h2>
            <p className="text-sm text-gray-600">
              Enter your phone number and the verification code sent to you
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* Phone Number */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <Phone className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.phone_number}
                  type="text"
                  name="phone_number"
                  placeholder="Phone Number*"
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
              </div>
              {formik.errors.phone_number && formik.touched.phone_number && (
                <div className="p-2 text-sm text-red-400" role="alert">
                  {formik.errors.phone_number}
                </div>
              )}
            </div>

            {/* Verification Code */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md px-3 bg-white">
                <ShieldCheck className="text-gray-400" size={20} />
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.verification_code}
                  type="text"
                  name="verification_code"
                  placeholder="Verification Code*"
                  maxLength={6}
                  className="p-2 w-full outline-none bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
              </div>
              {formik.errors.verification_code &&
                formik.touched.verification_code && (
                  <div className="p-2 text-sm text-red-400" role="alert">
                    {formik.errors.verification_code}
                  </div>
                )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Verifying..." : "Verify Phone Number"}
            </button>
          </form>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Didn't receive the code?{" "}
              <button
                type="button"
                onClick={() => toast.info("Please check your SMS messages")}
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                Resend Code
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
