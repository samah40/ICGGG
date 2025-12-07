import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { ChevronLeft, LocationEdit, Mail, Phone, Users } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useBrandSetup } from "~/contexts/BrandSetupContext";

export default function ContactInfo() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useBrandSetup();

  // Generic blur handler to save field values
  const handleBlurSave = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    if (name === "numberOfEmployees") {
      updateFormData({ [name]: Number(value) || 0 });
    } else {
      updateFormData({ [name]: value });
    }
  };

  //  typescript
  interface FormValues {
    businessNumber: string;
    businessEmail: string;
    location: string;
    numberOfEmployees: string;
  }

  //  Initial Values
  const initialValues: FormValues = {
    businessNumber: formData.businessNumber || "",
    businessEmail: formData.businessEmail || "",
    location: formData.location || "",
    numberOfEmployees: formData.numberOfEmployees?.toString() || "",
  };
  // --- NUMBER INPUT ---

  /**
   * @interface CustomNumberInputProps
   * @description Props for the CustomNumberInput component.
   */
  interface CustomNumberInputProps {
    placeholder: string;
    className?: string; // Pass-through classes for the input
    value: string | number;
    onChange: (value: string) => void;
  }

  /**
   * @component CustomNumberInput
   * @description A custom number input.
   * It has no border/padding to be used inside a wrapper.
   */
  const CustomNumberInput: React.FC<CustomNumberInputProps> = ({
    placeholder,
    className = "",
    value,
    onChange,
  }) => {
    // State to track if the input is focused
    const [isFocused, setIsFocused] = useState(false);

    // Determine the input type.
    // - If focused or already has a value, use 'date'.
    // - Otherwise, use 'text' to show the placeholder.
    const inputType = isFocused || value ? "number" : "text";

    return (
      <div className={`w-full ${className}`}>
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          // Base styling for the input
          className="block w-full text-gray-900 px-3 py-2 
                   placeholder-gray-500 outline-none"
        />
      </div>
    );
  };

  //  Yup Validation Schema
  const validationSchema = Yup.object({
    businessNumber: Yup.string()
      .required("Business number is required.")
      .matches(/^[0-9]+$/, "Business number must contain only numbers.")
      .min(10, "Business number must be at least 10 digits."),
    businessEmail: Yup.string()
      .required("Business email is required.")
      .email("Please enter a valid business email address."),
    location: Yup.string().required("Location is required."),
    numberOfEmployees: Yup.string()
      .required("Number of employees is required.")
      .matches(/^[0-9]+$/, "Number of employees must contain only numbers.")
      .min(1, "Number of employees must be at least 1."),
  });
  // create error messages

  //  Formik setup
  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // Update context with contact info
      updateFormData({
        businessNumber: values.businessNumber,
        businessEmail: values.businessEmail,
        location: values.location,
        numberOfEmployees: Number(values.numberOfEmployees),
      });
      navigate("/niche");
    },
  });
  const isDisabled = !(formik.isValid && formik.dirty);
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 w-full max-w-md">
          {/* Navigate back with data preserved in context */}
          <div className="flex items-center justify-start gap-2 mb-4">
            <button
              onClick={() => {
                // Save current form values before navigating back
                updateFormData({
                  businessNumber: formik.values.businessNumber,
                  businessEmail: formik.values.businessEmail,
                  location: formik.values.location,
                  numberOfEmployees:
                    Number(formik.values.numberOfEmployees) || 0,
                });
                navigate("/brand");
              }}
              className="text-gray-400 hover:text-gray-600 hover:scale-105 transition-transform duration-300"
            >
              <ChevronLeft className="text-gray-400" size={20} />
            </button>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
              Contact Information
            </h2>
          </div>

          {/*  Form */}
          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* Business Number */}
            <div>
              <div className="flex items-center border-2 border-gray-300 rounded-2xl px-3 py-2 bg-[#FAFAFA]">
                <Phone className="text-gray-400" size={18} />
                <input
                  type="text"
                  name="businessNumber"
                  placeholder="Business number *"
                  value={formik.values.businessNumber}
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  className="p-2 w-full outline-none text-gray-900 bg-[#FAFAFA]"
                />
              </div>
              {formik.errors.businessNumber &&
                formik.touched.businessNumber && (
                  <div className="text-red-600 text-sm mt-1">
                    {formik.errors.businessNumber}
                  </div>
                )}
            </div>

            {/* Business Email */}
            <div>
              <div className="flex items-center border-2 border-gray-300 rounded-2xl px-3 py-2 bg-[#FAFAFA]">
                <Mail className="text-gray-400" size={18} />
                <input
                  type="email"
                  name="businessEmail"
                  placeholder="Business Email *"
                  value={formik.values.businessEmail}
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  className="p-2 w-full outline-none text-gray-900 bg-[#FAFAFA]"
                />
              </div>
              {formik.errors.businessEmail && formik.touched.businessEmail && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.businessEmail}
                </div>
              )}
            </div>

            {/* Location */}
            <div>
              <div className="flex items-center border-2 border-gray-300 rounded-2xl px-3 py-2 bg-[#FAFAFA]">
                <LocationEdit className="text-gray-400" size={18} />
                <select
                  name="location"
                  value={formik.values.location}
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  className="p-2 w-full outline-none text-gray-900 bg-transparent"
                >
                  <option value="">Location *</option>
                  <option value="cairo">Cairo</option>
                  <option value="alexandria">Alexandria</option>
                  <option value="giza">Giza</option>
                </select>
              </div>
              {formik.errors.location && formik.touched.location && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.location}
                </div>
              )}
            </div>
            {/* Number of Employees */}
            <div>
              <div className="flex items-center border border-gray-300 rounded-md pl-3 bg-white">
                <Users className="text-gray-400" size={20} />
                <input
                  type="text"
                  name="numberOfEmployees"
                  id="numberOfEmployees"
                  placeholder="Number of employees *"
                  value={formik.values.numberOfEmployees || ""}
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  className="p-2 w-full outline-none text-gray-900 bg-[#FAFAFA]"
                />
              </div>
              {formik.errors.numberOfEmployees &&
                formik.touched.numberOfEmployees && (
                  <div className="text-red-600 text-sm mt-1">
                    {formik.errors.numberOfEmployees}
                  </div>
                )}
            </div>

            <button
              type="submit"
              disabled={isDisabled}
              className={`w-full mt-4 py-2 rounded-md font-semibold text-sm md:text-base transition-transform duration-300
    ${
      isDisabled
        ? "bg-gray-300 cursor-not-allowed text-gray-500"
        : "text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105"
    }`}
            >
              Next
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
