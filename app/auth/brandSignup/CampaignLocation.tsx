import { useNavigate } from "react-router";
import Sidebar from "./Sidebar";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiSnapchat,
  SiLinkedin,
  SiX,
} from "react-icons/si";
import { useState } from "react";
import ProgressBar from "~/auth/ProgressBar";
import { useBrandSetup } from "~/contexts/BrandSetupContext";
import { brandProfileApi, getUserId, setBrandProfileId } from "~/services/api";
import { toast } from "react-toastify";

export default function CampaignLocation() {
  const navigate = useNavigate();
  const { updateFormData, formData, resetFormData } = useBrandSetup();
  const [selected, setSelected] = useState<string[]>(
    formData.campaignPlatforms || [],
  );
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  function handleSelected(label: string) {
    if (selected.includes(label)) {
      setSelected(selected.filter((item) => item !== label));
    } else {
      setSelected([...selected, label]);
    }
  }

  async function handleNext() {
    if (selected.length === 0) {
      setError("Please select at least one platform before proceeding.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      // Update context with campaign platforms
      updateFormData({
        campaignPlatforms: selected,
      });

      // Get user ID from localStorage
      const userId = getUserId();
      if (!userId) {
        toast.error("User session expired. Please login again.");
        navigate("/login");
        return;
      }

      // Prepare brand profile data for API with new nested structure
      const phoneNumber = parseInt(formData.businessNumber || "0", 10);
      if (isNaN(phoneNumber) || phoneNumber === 0) {
        toast.error("Please provide a valid business phone number.");
        setIsLoading(false);
        return;
      }

      const brandProfileData = {
        user_id: userId,
        brand_name: formData.brandName || "",
        ...(formData.websiteURL && { website_url: formData.websiteURL }),
        brand_description: formData.brandDescription || "",
        phone_number: phoneNumber,
        business_email: formData.businessEmail || "",
        location: formData.location || "",
        brand_reference: {
          niche: formData.brandNiche || [],
          keywords: formData.brandKeywords || [],
          aim: formData.brandAims || [],
          platform: selected,
        },
        brand_social_media: [
          {
            instagram_url:
              formData.instagram === "yes"
                ? formData.instagramLink || null
                : null,
            facebook_url:
              formData.facebook === "yes"
                ? formData.facebookLink || null
                : null,
            youtube_url:
              formData.youtube === "yes" ? formData.youtubeLink || null : null,
            tiktok_url:
              formData.tiktok === "yes" ? formData.tiktokLink || null : null,
            twitter_url:
              formData.twitter === "yes" ? formData.twitterLink || null : null,
            snapchat_url:
              formData.snapchat === "yes"
                ? formData.snapchatLink || null
                : null,
            linkedin_url:
              formData.linkedin === "yes"
                ? formData.linkedinLink || null
                : null,
          },
        ],
      };

      // Submit to backend
      const response = await brandProfileApi.create(brandProfileData);

      console.log("Brand profile created:", response);

      // Store brand profile ID in cookies for future use (GET/PUT operations)
      // The API returns the response wrapped in { data: { id, ... } }
      const brandProfileId = response.id;
      if (brandProfileId) {
        setBrandProfileId(brandProfileId);
        console.log("Brand profile ID stored in cookies:", brandProfileId);
      } else {
        console.error("Brand profile ID not found in response:", response);
        toast.error(
          "Failed to store brand profile ID. Please refresh the page.",
        );
      }

      toast.success("Brand profile created successfully!");

      // Reset form data
      resetFormData();

      // Navigate to success page
      navigate("/SuccessMsgBrand");
    } catch (error: any) {
      console.error("Error creating brand profile:", error);
      if (error.errors) {
        // Display validation errors
        Object.entries(error.errors).forEach(
          ([field, messages]: [string, any]) => {
            messages.forEach((msg: string) => {
              toast.error(`${field}: ${msg}`);
            });
          },
        );
      } else {
        toast.error(
          error.message ||
            error.error ||
            "Failed to create brand profile. Please try again.",
        );
      }
    } finally {
      setIsLoading(false);
    }
  }
  function handlePrevious() {
    // Save current selection before navigating back
    updateFormData({
      campaignPlatforms: selected,
    });
    navigate("/BrandAim");
  }
  const locations = [
    {
      Platform: "Facebook",
      icon: <SiFacebook className="text-[#1877F2] text-3xl" />,
    },
    {
      Platform: "Instagram",
      icon: <SiInstagram className="text-[#E4405F] text-3xl" />,
    },
    {
      Platform: "TikTok",
      icon: <SiTiktok className="text-[#000000] text-3xl" />,
    },
    {
      Platform: "Snapchat",
      icon: <SiSnapchat className="text-[#FFFC00] text-3xl" />,
    },
    {
      Platform: "Twitter",
      icon: <SiX className="text-black text-3xl" />,
    },
    {
      Platform: "Linkedin",
      icon: <SiLinkedin className="text-[#0077B5] text-3xl" />,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex justify-center items-center p-4">
        <div className="bg-white shadow-md rounded-xl p-6 md:p-8 w-full max-w-4xl space-y-6">
          <div className="w-full mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900 text-left">
              Where do you want to run campaign?
            </h1>
            <ProgressBar currentStep={4} />
          </div>

          {/* Locations grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2  gap-6">
            {locations.map((location, i) => (
              <div
                key={i}
                onClick={() => {
                  handleSelected(location.Platform);
                }}
                className={`flex items-center justify-center gap-2 p-6 shadow-md rounded-xl border border-[#C2C2C2] hover:shadow-lg transition-shadow cursor-pointer
${selected.includes(location.Platform) ? "shadow-xl bg-gray-300" : "bg-[#F3F3F3]"}`}
              >
                <div className="flex gap-2 items-center justify-center">
                  {location.icon}
                  <h2 className="text-gray-900 font-medium">
                    {location.Platform}
                  </h2>
                </div>
              </div>
            ))}
          </div>
          {error && <div className="text-red-500">{error}</div>}
          <div className="flex mt-4 pt-4 justify-between items-center w-full">
            <button
              type="button"
              onClick={handlePrevious}
              className="px-4 py-2 rounded-md font-semibold text-white bg-gray-300 hover:scale-105 transition-transform duration-300 text-sm md:text-base"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={handleNext}
              // disabled if selected is empty or loading
              disabled={selected.length === 0 || isLoading}
              className={`px-4  py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base ${selected.length === 0 || isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isLoading
                ? "Creating Profile..."
                : selected.length === 0
                  ? "Select a platform"
                  : "Complete Setup"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
