import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SidebarInfluencer from "./SidebarInfluencer";
import { CalendarDays, Globe, IdCard } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useInfluencerSetup } from "~/contexts/InfluencerSetupContext";

export default function InfluencerInformation() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useInfluencerSetup();

  const [isLoading, setIsLoading] = useState(false);

  //  Initial form values
  const initialValues = {
    influencerName: formData.influencerName || "",
    displayName: formData.displayName || "",
    birthDate: formData.birthDate || "",
    nationality: formData.nationality || "",
    idType: formData.idType || "",
    idNumber: formData.idNumber || "",
  };

  interface CustomDateInputProps {
    placeholder: string;
    className?: string;
    value: string;
    onChange: (value: string) => void;
    onBlur: () => void;
  }

  const CustomDateInput: React.FC<CustomDateInputProps> = ({
    placeholder,
    className = "",
    value,
    onChange,
    onBlur,
  }) => {
    // State to track if the input is focused
    const [isFocused, setIsFocused] = useState(false);

    // Determine the input type.
    // - If focused or already has a value, use 'date'.
    // - Otherwise, use 'text' to show the placeholder.
    const inputType = isFocused || value ? "date" : "text";

    return (
      <div className={`w-full ${className}`}>
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            onBlur();
          }}
          placeholder={placeholder}
          // Base styling for the input
          className="block w-full text-gray-900 px-3 py-2 
                   placeholder-gray-500 outline-none"
        />
      </div>
    );
  };

  //  Yup validation schema
  const validationSchema = Yup.object({
    influencerName: Yup.string()
      .required("Influencer Name is required")
      .min(2, "Influencer Name must be at least 2 characters")
      .max(100, "Influencer Name must not exceed 100 characters"),
    displayName: Yup.string()
      .required("Display Name is required")
      .min(2, "Display Name must be at least 2 characters")
      .max(50, "Display Name must not exceed 50 characters"),
    birthDate: Yup.date()
      .required("Birth Date is required")
      .max(new Date(), "Birth Date cannot be in the future")
      .test("age", "You must be at least 18 years old", function (value) {
        if (!value) return false;
        const today = new Date();
        const birthDate = new Date(value);
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (
          monthDiff < 0 ||
          (monthDiff === 0 && today.getDate() < birthDate.getDate())
        ) {
          return age - 1 >= 18;
        }
        return age >= 18;
      }),
    nationality: Yup.string().required("Nationality is required"),
    idType: Yup.string().required("ID Type is required"),
    idNumber: Yup.string()
      .required("ID Number is required")
      .min(10, "ID Number must be at least 10 digits")
      .max(20, "ID Number must not exceed 20 digits")
      .matches(/^[0-9]+$/, "ID Number must contain only numbers"),
  });

  //  Formik setup
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        console.log("Form submitted with values:", values);
        // Update context with influencer information
        updateFormData({
          influencerName: values.influencerName,
          displayName: values.displayName,
          birthDate: values.birthDate,
          nationality: values.nationality,
          idType: values.idType,
          idNumber: values.idNumber,
        });
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        navigate("/WorkingAccounts");
      } catch (error) {
        console.error("Submission error:", error);
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      <SidebarInfluencer />

      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 md:p-8 w-full max-w-md">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center text-gray-900">
            Influencer Information
          </h2>

          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* Influencer Name */}
            <div>
              <div
                className={`flex items-center border ${
                  formik.touched.influencerName && formik.errors.influencerName
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-xl px-3 bg-white`}
              >
                <input
                  type="text"
                  name="influencerName"
                  placeholder="Influencer Name as ID *"
                  value={formik.values.influencerName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="p-2 w-full outline-none text-gray-900 placeholder-gray-500"
                />
              </div>
              {formik.touched.influencerName &&
                formik.errors.influencerName && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.influencerName}
                  </p>
                )}
            </div>

            {/* Display Name */}
            <div>
              <div
                className={`flex items-center border ${
                  formik.touched.displayName && formik.errors.displayName
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-xl px-3 bg-white`}
              >
                <input
                  type="text"
                  name="displayName"
                  placeholder="Display Name on platform*"
                  value={formik.values.displayName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="p-2 w-full outline-none text-gray-900 placeholder-gray-500"
                />
              </div>
              {formik.touched.displayName && formik.errors.displayName && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.displayName}
                </p>
              )}
            </div>

            {/* Birth Date */}
            <div>
              <div
                className={`flex items-center border ${
                  formik.touched.birthDate && formik.errors.birthDate
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-md pl-3 bg-white`}
              >
                <CalendarDays className="text-gray-400" size={20} />
                <CustomDateInput
                  placeholder="Date of birth *"
                  value={formik.values.birthDate}
                  onChange={(value) => formik.setFieldValue("birthDate", value)}
                  onBlur={() => formik.setFieldTouched("birthDate", true)}
                />
              </div>
              {formik.touched.birthDate && formik.errors.birthDate && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.birthDate}
                </p>
              )}
            </div>

            {/* Nationality */}
            <div>
              <div
                className={`flex items-center border ${
                  formik.touched.nationality && formik.errors.nationality
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-md px-3 bg-white`}
              >
                <Globe className="text-gray-400" size={18} />
                <select
                  name="nationality"
                  value={formik.values.nationality}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="p-2 w-full outline-none text-gray-900 bg-transparent"
                >
                  <option value="">Nationality *</option>
                  <option value="Egyptian">Egyptian</option>
                  <option value="Saudi">Saudi</option>
                  <option value="American">American</option>
                </select>
              </div>
              {formik.touched.nationality && formik.errors.nationality && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.nationality}
                </p>
              )}
            </div>

            {/* ID Type */}
            <div>
              <div
                className={`flex items-center border ${
                  formik.touched.idType && formik.errors.idType
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-md px-3 bg-white`}
              >
                <IdCard className="text-gray-400" size={20} />
                <select
                  name="idType"
                  value={formik.values.idType}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="p-2 w-full outline-none text-gray-900 bg-transparent"
                >
                  <option value="">ID Type *</option>
                  <option value="Passport">Passport</option>
                  <option value="National ID">National ID</option>
                  <option value="Driver's License">Driver's License</option>
                </select>
              </div>
              {formik.touched.idType && formik.errors.idType && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.idType}
                </p>
              )}
            </div>

            {/* ID Number */}
            <div>
              <div
                className={`flex items-center border ${
                  formik.touched.idNumber && formik.errors.idNumber
                    ? "border-red-500"
                    : "border-gray-300"
                } rounded-md px-3 bg-white`}
              >
                <IdCard className="text-gray-400" size={20} />
                <input
                  value={formik.values.idNumber}
                  type="text"
                  name="idNumber"
                  placeholder="ID Number *"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="p-2 w-full outline-none text-gray-900 bg-transparent"
                />
              </div>
              {formik.touched.idNumber && formik.errors.idNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.idNumber}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !formik.isValid || !formik.dirty}
              className={`w-full py-2 rounded-xl font-semibold text-white bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform ${
                isLoading || !formik.isValid || !formik.dirty
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:scale-105"
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                "Next"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
