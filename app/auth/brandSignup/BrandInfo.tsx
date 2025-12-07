import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import * as Yup from "yup";
import { useFormik } from "formik";
import React from "react";
import { useBrandSetup } from "~/contexts/BrandSetupContext";

export default function BrandInfo() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useBrandSetup();

  // Generic blur handler to save field values
  const handleBlurSave = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    updateFormData({ [name]: value });
  };

  interface FormValues {
    brandName: string;
    websiteURL: string;
    brandDescription: string;
    instagram: string;
    instagramLink?: string;
    facebook: string;
    facebookLink?: string;
    youtube: string;
    youtubeLink?: string;
    tiktok: string;
    tiktokLink?: string;
  }

  const initialValues: FormValues = {
    brandName: formData.brandName || "",
    websiteURL: formData.websiteURL || "",
    brandDescription: formData.brandDescription || "",
    instagram: formData.instagram || "",
    instagramLink: formData.instagramLink || "",
    facebook: formData.facebook || "",
    facebookLink: formData.facebookLink || "",
    youtube: formData.youtube || "",
    youtubeLink: formData.youtubeLink || "",
    tiktok: formData.tiktok || "",
    tiktokLink: formData.tiktokLink || "",
  };

  const validationSchema = Yup.object({
    brandName: Yup.string()
      .required("Brand name is required.")
      .min(3, "Brand name must be at least 3 characters."),
    websiteURL: Yup.string()
      .url("Please enter a valid website URL.")
      .notRequired(),
    brandDescription: Yup.string()
      .required("Brand description is required.")
      .min(10, "Description must be at least 10 characters long."),
    instagram: Yup.string().required(
      "Please select if you have an Instagram page.",
    ),
    instagramLink: Yup.string().when("instagram", {
      is: "yes",
      then: (schema) =>
        schema
          .required("Instagram profile link is required.")
          .url("Please enter a valid URL."),
      otherwise: (schema) => schema.notRequired(),
    }),
    facebook: Yup.string().required(
      "Please select if you have a Facebook page.",
    ),
    facebookLink: Yup.string().when("facebook", {
      is: "yes",
      then: (schema) =>
        schema
          .required("Facebook profile link is required.")
          .url("Please enter a valid URL."),
      otherwise: (schema) => schema.notRequired(),
    }),
    youtube: Yup.string().required(
      "Please select if you have a Youtube Channel.",
    ),
    youtubeLink: Yup.string().when("youtube", {
      is: "yes",
      then: (schema) => schema.url("Please enter a valid URL."),
      otherwise: (schema) => schema.notRequired(),
    }),
    tiktok: Yup.string().required(
      "Please select if you have a Tiktok Account.",
    ),
    tiktokLink: Yup.string().when("tiktok", {
      is: "yes",
      then: (schema) => schema.url("Please enter a valid URL."),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // Update context with brand info
      updateFormData({
        brandName: values.brandName,
        websiteURL: values.websiteURL,
        brandDescription: values.brandDescription,
        instagram: values.instagram,
        instagramLink: values.instagramLink,
        facebook: values.facebook,
        facebookLink: values.facebookLink,
        youtube: values.youtube,
        youtubeLink: values.youtubeLink,
        tiktok: values.tiktok,
        tiktokLink: values.tiktokLink,
      });
      navigate("/contact");
    },
  });
  const isDisabled = !(formik.isValid && formik.dirty);

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 md:p-8 w-full max-w-md">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center text-gray-900">
            Brand Information
          </h2>

          <form
            className="space-y-5 text-gray-900"
            onSubmit={formik.handleSubmit}
          >
            {/* Base input styling */}
            <style>{`
              input, textarea, select {
                -webkit-appearance: none;
                -moz-appearance: none;
                appearance: none;
                border-radius: 8px;
                font-family: 'Poppins', sans-serif;
              }
              input[type="radio"] {
                all: unset;
                display: inline-block;
                width: 18px;
                height: 18px;
                border: 2px solid #ec4899; /* pink-600 */
                border-radius: 50%;
                position: relative;
                cursor: pointer;
              }
              input[type="radio"]:checked::after {
                content: "";
                width: 10px;
                height: 10px;
                background: #ec4899;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                border-radius: 50%;
              }
            `}</style>

            {/* Brand Name */}
            <div>
              <input
                onChange={formik.handleChange}
                onBlur={(e) => {
                  formik.handleBlur(e);
                  handleBlurSave(e);
                }}
                name="brandName"
                value={formik.values.brandName}
                type="text"
                placeholder="Brand Name"
                className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all"
              />
              {formik.touched.brandName && formik.errors.brandName && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.brandName}
                </div>
              )}
            </div>

            {/* Website URL */}
            <div>
              <input
                onChange={formik.handleChange}
                onBlur={(e) => {
                  formik.handleBlur(e);
                  handleBlurSave(e);
                }}
                name="websiteURL"
                value={formik.values.websiteURL}
                type="text"
                placeholder="Website URL (optional)"
                className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all"
              />
              {formik.touched.websiteURL && formik.errors.websiteURL && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.websiteURL}
                </div>
              )}
            </div>

            {/* Brand Description */}
            <div>
              <textarea
                onChange={formik.handleChange}
                onBlur={(e) => {
                  formik.handleBlur(e);
                  handleBlurSave(e);
                }}
                name="brandDescription"
                value={formik.values.brandDescription}
                placeholder="Brand Description"
                className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all min-h-[100px]"
              ></textarea>
              {formik.touched.brandDescription &&
                formik.errors.brandDescription && (
                  <div className="text-red-600 text-sm mt-1">
                    {formik.errors.brandDescription}
                  </div>
                )}
            </div>

            {/* Instagram */}
            <div className="flex flex-col gap-2">
              <p className="text-gray-900 mb-1">
                Do you have an Instagram Page?
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="instagram"
                  value="yes"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ instagram: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                Yes
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="instagram"
                  value="no"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ instagram: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                No
              </label>
              {formik.touched.instagram && formik.errors.instagram && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.instagram}
                </div>
              )}
            </div>

            {/* Instagram Link */}
            {formik.values.instagram === "yes" && (
              <div>
                <input
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  name="instagramLink"
                  value={formik.values.instagramLink}
                  type="text"
                  placeholder="Instagram profile link *"
                  className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all"
                />
                {formik.touched.instagramLink &&
                  formik.errors.instagramLink && (
                    <div className="text-red-600 text-sm mt-1">
                      {formik.errors.instagramLink}
                    </div>
                  )}
              </div>
            )}

            {/* Facebook */}
            <div className="flex flex-col gap-2">
              <p className="text-gray-900 mb-1">Do you have a Facebook Page?</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="facebook"
                  value="yes"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ facebook: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                Yes
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="facebook"
                  value="no"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ facebook: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                No
              </label>
              {formik.touched.facebook && formik.errors.facebook && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.facebook}
                </div>
              )}
            </div>

            {/* facebook Link */}
            {formik.values.facebook === "yes" && (
              <div>
                <input
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  name="facebookLink"
                  value={formik.values.facebookLink}
                  type="text"
                  placeholder="Facebook profile link *"
                  className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all"
                />
                {formik.touched.facebookLink && formik.errors.facebookLink && (
                  <div className="text-red-600 text-sm mt-1">
                    {formik.errors.facebookLink}
                  </div>
                )}
              </div>
            )}
            {/* Youtube */}
            <div className="flex flex-col gap-2">
              <p className="text-gray-900 mb-1">
                Do you have a Youtube Channel?
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="youtube"
                  value="yes"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ youtube: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                Yes
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="youtube"
                  value="no"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ youtube: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                No
              </label>
              {formik.touched.youtube && formik.errors.youtube && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.youtube}
                </div>
              )}
            </div>

            {/* Youtube Link */}
            {formik.values.youtube === "yes" && (
              <div>
                <input
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  name="youtubeLink"
                  value={formik.values.youtubeLink}
                  type="text"
                  placeholder="Youtube channel link *"
                  className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all"
                />
                {formik.touched.youtubeLink && formik.errors.youtubeLink && (
                  <div className="text-red-600 text-sm mt-1">
                    {formik.errors.youtubeLink}
                  </div>
                )}
              </div>
            )}

            {/* Tiktok */}
            <div className="flex flex-col gap-2">
              <p className="text-gray-900 mb-1">
                Do you have a Tiktok Account?
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tiktok"
                  value="yes"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ tiktok: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                Yes
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tiktok"
                  value="no"
                  onChange={(e) => {
                    formik.handleChange(e);
                    updateFormData({ tiktok: e.target.value });
                  }}
                  onBlur={formik.handleBlur}
                />
                No
              </label>
              {formik.touched.tiktok && formik.errors.tiktok && (
                <div className="text-red-600 text-sm mt-1">
                  {formik.errors.tiktok}
                </div>
              )}
            </div>

            {/* Tiktok Link */}
            {formik.values.tiktok === "yes" && (
              <div>
                <input
                  onChange={formik.handleChange}
                  onBlur={(e) => {
                    formik.handleBlur(e);
                    handleBlurSave(e);
                  }}
                  name="tiktokLink"
                  value={formik.values.tiktokLink}
                  type="text"
                  placeholder="Tiktok account link *"
                  className="w-full p-3 border border-gray-400 rounded-lg outline-none focus:border-pink-500 transition-all"
                />
                {formik.touched.tiktokLink && formik.errors.tiktokLink && (
                  <div className="text-red-600 text-sm mt-1">
                    {formik.errors.tiktokLink}
                  </div>
                )}
              </div>
            )}

            {/* Submit Button */}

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
