import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SidebarInfluencer from "./SidebarInfluencer";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ChevronLeft } from "lucide-react";
import { useInfluencerSetup } from "~/contexts/InfluencerSetupContext";

export default function PerformanceNiche() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useInfluencerSetup();

  interface FormValues {
    niche: string;
    location: string;
    age: string;
    gender: string;
    contentLanguage: string;
  }

  const formik = useFormik<FormValues>({
    initialValues: {
      niche: formData.niche || "",
      location: formData.location || "",
      age: formData.age || "",
      gender: formData.gender || "",
      contentLanguage: formData.contentLanguage || "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      niche: Yup.string().required("Please enter your niche."),
      location: Yup.string().required("Please enter your location."),
      age: Yup.string().required("Please enter your age.").matches(/^[0-9]{2}$/, "Age must be a be between 14 and 99"),
      gender: Yup.string().required("Please select your gender."),
      contentLanguage: Yup.string().required("Please select content language."),
    }),
    onSubmit: async (values) => {
      console.log(values);
      // Update context with performance niche data
      updateFormData({
        niche: values.niche,
        location: values.location,
        age: values.age,
        gender: values.gender,
        contentLanguage: values.contentLanguage,
      });

      // Prepare data for API submission
      try {
        // Import the API function dynamically to avoid import errors
        const { influencerProfileApi } = await import("~/services/api");

        // Build the complete profile data from context
        const completeData = {
          ...formData, // Get all data from context
          niche: values.niche,
          location: values.location,
          age: values.age,
          gender: values.gender,
          contentLanguage: values.contentLanguage,
        };

        // Transform to match API schema
        const apiData = {
          name_as_in_id: completeData.influencerName || "",
          name_on_platform: completeData.displayName || "",
          date_of_birth: completeData.birthDate || "",
          nationality: completeData.nationality || "",
          id_type: completeData.idType || "",
          id_number: completeData.idNumber || "",
          niche: completeData.niche || "",
          location: completeData.location || "",
          age: String(completeData.age || 0),
          gender: completeData.gender || "",
          language: completeData.contentLanguage || "",
          working_account: {
            // Map platform data to API format
            ...(completeData.platformData?.Instagram && {
              instagram_username: completeData.displayName || "",
              instagram_account_link: completeData.platformData.Instagram.link,
              instagram_followers_number: parseInt(completeData.platformData.Instagram.followers) || 0,
              instagram_number_of_posts: parseInt(completeData.platformData.Instagram.numberOfPosts || "0") || 0,
            }),
            ...(completeData.platformData?.TikTok && {
              tiktok_username: completeData.displayName || "",
              tiktok_account_link: completeData.platformData.TikTok.link,
              tiktok_followers_number: parseInt(completeData.platformData.TikTok.followers) || 0,
              tiktok_number_of_posts: parseInt(completeData.platformData.TikTok.numberOfPosts || "0") || 0,
            }),
            ...(completeData.platformData?.YouTube && {
              youtube_channel_name: completeData.displayName || "",
              youtube_channel_link: completeData.platformData.YouTube.link,
              youtube_subscribers_number: parseInt(completeData.platformData.YouTube.followers) || 0,
              youtube_number_of_videos: parseInt(completeData.platformData.YouTube.numberOfPosts || "0") || 0,
            }),
            ...(completeData.platformData?.Facebook && {
              facebook_page_name: completeData.displayName || "",
              facebook_page_link: completeData.platformData.Facebook.link,
              facebook_followers_number: parseInt(completeData.platformData.Facebook.followers) || 0,
              facebook_number_of_posts: parseInt(completeData.platformData.Facebook.numberOfPosts || "0") || 0,
            }),
          },
          content_specs: {
            location: completeData.location || "",
            niche: completeData.niche || "",
            language: completeData.contentLanguage || "",
            main_platform: completeData.selectedPlatforms?.[0] || "",
            platform_video_1_url: completeData.platform_video_1_url || null,
            platform_video_2_url: completeData.platform_video_2_url || null,
          },
        };

        console.log("Submitting to API:", apiData);
        
        // Create influencer profile via API
        const response = await influencerProfileApi.create(apiData);
        
        console.log("Profile created successfully:", response);
        
        // Navigate to success page
        navigate("/DownloadApp");
      } catch (error: any) {
        console.error("Failed to create influencer profile:", error);
        // TODO: Show error message to user
        alert(`Failed to create profile: ${error?.message || error?.error || "Unknown error"}`);
      }
    },
  });

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <SidebarInfluencer />

      {/* Main content */}
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white  shadow-lg rounded-2xl p-6 md:p-8 w-full max-w-md">
          <div className="flex items-center mb-6 justify-start gap-4">
            <Link to="/WorkingAccounts">
              <ChevronLeft className="text-gray-900" size={20} />
            </Link>
            <h2 className="text-2xl md:text-3xl font-semibold  text-center text-gray-900">
              Performance Niche
            </h2>
          </div>

          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* Niche */}
            <div className="flex items-center border rounded-md px-3 bg-[#FAFAFA]">
              <input
                type="text"
                name="niche"
                className="p-2 w-full placeholder:text-gray-400 outline-none text-gray-900 bg-transparent"
                placeholder="Your niche ex: Fitness, Travel, Beauty"
                value={formik.values.niche}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.niche && formik.errors.niche && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.niche}</p>
            )}
              {/* Your age */}
            <div className="flex items-center border rounded-md px-3 bg-[#FAFAFA]">
              <input
                name="age"
                type="string"
                className="p-2 w-full outline-none placeholder:text-gray-400 text-gray-900 bg-transparent"
                placeholder="Your age *"
                value={formik.values.age}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.age && formik.errors.age && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.age}
              </p>
            )}

            {/*  Location */}
            <div className="flex items-center border rounded-md px-3 bg-[#FAFAFA]">
              <select
                name="location"
                className="p-2 w-full outline-none text-gray-900 bg-transparent"
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">Your location *</option>
                <option value="Egypt">Egypt</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="UAE">United Arab Emirates</option>
                <option value="United States">United States</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {formik.touched.location && formik.errors.location && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.location}
              </p>
            )}

          

            {/* Gender */}
            <div className="flex items-center border rounded-md px-3 bg-[#FAFAFA]">
              <select
                name="gender"
                className="p-2 w-full outline-none text-gray-900 bg-transparent"
                value={formik.values.gender}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">Your gender *</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {formik.touched.gender && formik.errors.gender && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.gender}
              </p>
            )}

            {/* Content Language */}
            <div className="flex items-center border rounded-md px-3 bg-[#FAFAFA]">
              <select
                name="contentLanguage"
                className="p-2 w-full outline-none text-gray-900 bg-transparent"
                value={formik.values.contentLanguage}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">Content language *</option>
                <option value="English">English</option>
                <option value="Arabic">Arabic</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {formik.touched.contentLanguage && formik.errors.contentLanguage && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.contentLanguage}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2 rounded-xl font-semibold text-white bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform"
            >
              Next
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
