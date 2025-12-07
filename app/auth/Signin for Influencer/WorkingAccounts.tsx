import React from "react";
import { Link, useNavigate } from "react-router";
import SidebarInfluencer from "./SidebarInfluencer";
import { LocationEdit, ChevronDown, ChevronLeft } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useInfluencerSetup } from "~/contexts/InfluencerSetupContext";
import Checkbox from "~/components/separateComponents/Checkbox";

export default function WorkingAccounts() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useInfluencerSetup();
  const platforms = ["Instagram", "TikTok", "YouTube", "Facebook"];
  const [activeTab, setActiveTab] = React.useState<string>("");

  const formik = useFormik({
    initialValues: {
      selectedPlatforms: formData.selectedPlatforms || ([] as string[]),
      platformData:
        formData.platformData ||
        ({} as Record<
          string,
          {
            link: string;
            followers: string;
            pageLikes?: string;
            numberOfPosts: string;
          }
        >),
      platform_video_1_url: formData.platform_video_1_url || "",
      platform_video_2_url: formData.platform_video_2_url || "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      selectedPlatforms: Yup.array().min(
        1,
        "Please select at least one platform",
      ),
      platform_video_1_url: Yup.string().url("Must be a valid URL").required("Video URL 1 is required"),
      platform_video_2_url: Yup.string().url("Must be a valid URL").required("Video URL 2 is required"),
      // Dynamic validation for platform data
      platformData: Yup.lazy((obj) => {
        const shape: any = {};
        // We can't easily access selectedPlatforms here in Yup.lazy without context, 
        // but we can validate all keys present in platformData
        if (obj) {
          Object.keys(obj).forEach((key) => {
            shape[key] = Yup.object({
              link: Yup.string().required("Link is required"),
              followers: Yup.number().required("Followers count is required"),
              numberOfPosts: Yup.number().required("Number of posts is required"),
            });
          });
        }
        return Yup.object(shape);
      }),
    }),
    onSubmit: (values) => {
      console.log(values);
      updateFormData({
        selectedPlatforms: values.selectedPlatforms,
        platformData: values.platformData,
        platform_video_1_url: values.platform_video_1_url,
        platform_video_2_url: values.platform_video_2_url,
      });
      navigate("/performanceNiche");
    },
  });

  // Set active tab when platforms change
  React.useEffect(() => {
    if (formik.values.selectedPlatforms.length > 0 && !formik.values.selectedPlatforms.includes(activeTab)) {
      setActiveTab(formik.values.selectedPlatforms[0]);
    } else if (formik.values.selectedPlatforms.length === 0) {
      setActiveTab("");
    }
  }, [formik.values.selectedPlatforms]);

  const togglePlatform = (name: string) => {
    if (formik.values.selectedPlatforms.includes(name)) {
      formik.setFieldValue(
        "selectedPlatforms",
        formik.values.selectedPlatforms.filter((p) => p !== name),
      );
      const updatedPlatformData = { ...formik.values.platformData };
      delete updatedPlatformData[name];
      formik.setFieldValue("platformData", updatedPlatformData);
    } else {
      formik.setFieldValue("selectedPlatforms", [
        ...formik.values.selectedPlatforms,
        name,
      ]);
      formik.setFieldValue(`platformData.${name}`, {
        link: "",
        followers: "",
        numberOfPosts: "",
        ...(name === "Facebook" || name === "TikTok" ? { pageLikes: "" } : {}),
      });
      setActiveTab(name); // Switch to newly added platform
    }
  };

  const updatePlatformField = (
    platform: string,
    field: string,
    value: string,
  ) => {
    formik.setFieldValue(`platformData.${platform}.${field}`, value);
  };

  const [open, setOpen] = React.useState(true);
  const dropdownRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex min-h-screen">
      <SidebarInfluencer />

      <div className="w-3/4 bg-gray-100 flex text-gray-900 justify-center items-center">
        <div
          className="bg-white shadow-xl rounded-2xl p-8 w-[420px]"
          ref={dropdownRef}
        >
          <div className="flex items-center mb-6 justify-start gap-4">
            <Link to="/InfluencerInformation">
              <ChevronLeft className="text-gray-900" size={20} />
            </Link>
            <h2 className="text-center text-2xl font-semibold ">
              Working Accounts
            </h2>
          </div>

          <form onSubmit={formik.handleSubmit}>
            {/* Platform dropdown */}
            <div className="mb-5 relative">
              <div
                onClick={() => setOpen(!open)}
                className="flex items-center justify-between rounded-xl px-3 py-2 bg-[#FAFAFA] cursor-pointer"
              >
                <div className="flex items-center gap-2 text-gray-700">
                  <LocationEdit size={18} className="text-gray-400" />
                  <span>
                    {formik.values.selectedPlatforms.length > 0
                      ? formik.values.selectedPlatforms.join(", ")
                      : "Select Platforms *"}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
                />
              </div>

              {open && (
                <div className=" mt-2 w-full bg-white border rounded-md shadow-lg z-10 p-3 max-h-48 overflow-y-auto">
                  {platforms.map((name) => (
                    <label
                      key={name}
                      className="flex items-center gap-2 mb-2 text-gray-700 cursor-pointer"
                    >
                      <Checkbox 
                        checked={formik.values.selectedPlatforms.includes(name)}
                        onChange={() => togglePlatform(name)}
                      />
                      <span>{name}</span>
                    </label>
                  ))}
                </div>
              )}
              {formik.touched.selectedPlatforms &&
                formik.errors.selectedPlatforms && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.selectedPlatforms}
                  </p>
                )}
            </div>

            {/* Tabs */}
            {formik.values.selectedPlatforms.length > 0 && (
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {formik.values.selectedPlatforms.map((platform) => (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => setActiveTab(platform)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      activeTab === platform
                        ? "bg-[#F77839] text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            )}

            {/* Active Tab Content */}
            {activeTab && formik.values.selectedPlatforms.includes(activeTab) && (
              <div className="mb-6 border-b pb-4">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">
                  {activeTab} Details
                </h3>

                {/* Account Link */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder={`${activeTab} Account link *`}
                    value={formik.values.platformData[activeTab]?.link || ""}
                    onChange={(e) =>
                      updatePlatformField(activeTab, "link", e.target.value)
                    }
                    className="w-full bg-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#F77839]"
                  />
                </div>

                {/* Followers */}
                <div className="mb-3">
                  <input
                    type="number"
                    placeholder={`Followers on ${activeTab} *`}
                    value={
                      formik.values.platformData[activeTab]?.followers || ""
                    }
                    onChange={(e) =>
                      updatePlatformField(activeTab, "followers", e.target.value)
                    }
                    className="w-full bg-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#F77839]"
                  />
                </div>

                {/* Number of Posts (Platform Specific) */}
                <div className="mb-3">
                  <input
                    type="number"
                    placeholder={`Number of posts on ${activeTab} *`}
                    value={
                      formik.values.platformData[activeTab]?.numberOfPosts || ""
                    }
                    onChange={(e) =>
                      updatePlatformField(activeTab, "numberOfPosts", e.target.value)
                    }
                    className="w-full bg-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#F77839]"
                  />
                </div>

                {/* Page Likes (only for Facebook and TikTok) */}
                {(activeTab === "Facebook" || activeTab === "TikTok") && (
                  <div className="mb-3">
                    <input
                      type="number"
                      placeholder={`Page likes on ${activeTab} *`}
                      value={
                        formik.values.platformData[activeTab]?.pageLikes || ""
                      }
                      onChange={(e) =>
                        updatePlatformField(
                          activeTab,
                          "pageLikes",
                          e.target.value,
                        )
                      }
                      className="w-full bg-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#F77839]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Video URLs for Main Platform (First Selected) */}
            {formik.values.selectedPlatforms.length > 0 && (
              <div className="mb-6 border-b pb-4">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">
                  Content Samples 
                </h3>
                <div className="mb-3">
                  <input
                    type="text"
                    name="platform_video_1_url"
                    placeholder="Video URL 1 "
                    value={formik.values.platform_video_1_url}
                    onChange={formik.handleChange}
                    className="w-full bg-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#F77839]"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    name="platform_video_2_url"
                    placeholder="Video URL 2 "
                    value={formik.values.platform_video_2_url}
                    onChange={formik.handleChange}
                    className="w-full bg-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#F77839]"
                  />
                </div>
              </div>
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
