import {
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  MoreVertical,
  Pencil,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  brandProfileApi,
  influencerProfileApi,
  getAuthToken,
  getBrandProfileId,
  getUserId,
  setBrandProfileId,
} from "~/services/api";
import type { BrandProfileResponse, InfluencerProfileResponse } from "~/services/api";
import { toast } from "react-toastify";

export default function AccountSetting() {
  const navigate = useNavigate();
  const [brandProfile, setBrandProfile] = useState<BrandProfileResponse | null>(
    null,
  );
  const [influencerProfile, setInfluencerProfile] = useState<InfluencerProfileResponse | null>(
    null,
  );
  const [userType, setUserType] = useState<"brand" | "influencer" | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, any>>({});

  // Fetch profile data (either influencer or brand)
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const userId = getUserId();
        if (!userId) {
          setError("User not authenticated. Please login again.");
          toast.error("User session expired. Please login again.");
          navigate("/login");
          setLoading(false);
          return;
        }

        // First, try to fetch influencer profile using /influencers/me
        try {
          console.log("Attempting to fetch influencer profile...");
          const inflProfile = await influencerProfileApi.getMe();
          
          if (inflProfile && inflProfile.id) {
            console.log("Influencer profile found:", inflProfile);
            setInfluencerProfile(inflProfile);
            setUserType("influencer");
            setLoading(false);
            return;
          }
        } catch (inflErr: any) {
          console.log("No influencer profile found, checking for brand profile...");
          // If influencer profile doesn't exist, try brand profile
        }

        // If no influencer profile, try brand profile
        let brandProfileId = getBrandProfileId();

        // If ID is not in localStorage, try to get it by user_id
        if (!brandProfileId) {
          try {
            console.log(
              "Brand profile ID not in localStorage, fetching by user_id:",
              userId,
            );
            const profile = await brandProfileApi.getByUserId(userId);

            // Store the ID for future use
            if (profile.id) {
              setBrandProfileId(profile.id);
              brandProfileId = profile.id;
              console.log(
                "Brand profile ID stored from user_id lookup:",
                profile.id,
              );
            }

            setBrandProfile(profile);
            setUserType("brand");
            setLoading(false);
            return;
          } catch (fallbackErr: any) {
            console.error(
              "Error fetching brand profile by user_id:",
              fallbackErr,
            );
            // If fallback also fails, show error
            setError(
              "No profile found. Please complete your setup.",
            );
            toast.info(
              "No profile found. Please choose an account type to continue.",
            );
            setLoading(false);
            return;
          }
        }

        // Get brand profile by ID using GET /brand-profiles/{id}
        console.log("Fetching brand profile by ID:", brandProfileId);
        const profile = await brandProfileApi.getById(brandProfileId);

        // Ensure ID is stored (in case it wasn't before)
        if (profile.id && profile.id !== brandProfileId) {
          setBrandProfileId(profile.id);
        }

        setBrandProfile(profile);
        setUserType("brand");
      } catch (err: any) {
        console.error("Error fetching profile:", err);
        setError(err.message || "Failed to load profile");

        // If GET by ID fails, try fallback to user_id
        if (
          err.error === "Brand profile not found" ||
          err.message?.includes("not found") ||
          err.message?.includes("404")
        ) {
          const userId = getUserId();
          if (userId) {
            try {
              console.log("Retrying with user_id fallback:", userId);
              const profile = await brandProfileApi.getByUserId(userId);
              if (profile.id) {
                setBrandProfileId(profile.id);
              }
              setBrandProfile(profile);
              setUserType("brand");
              setLoading(false);
              return;
            } catch (fallbackErr: any) {
              console.error("Fallback also failed:", fallbackErr);
              toast.info(
                "No profile found. Please complete your setup.",
              );
            }
          } else {
            toast.info(
              "No profile found. Please choose an account type.",
            );
          }
        } else {
          toast.error("Failed to load profile. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // Handle edit button click
  const handleEdit = (field: string, currentValue: any) => {
    setEditingField(field);
    setEditValues({ [field]: currentValue });
  };

  // Handle save
  const handleSave = async (field: string) => {
    const brandProfileId = getBrandProfileId();

    if (!brandProfileId) {
      toast.error(
        "Brand profile ID not found. Please complete your brand setup.",
      );
      return;
    }

    try {
      setLoading(true);
      const updateData: any = {};

      switch (field) {
        case "brand_name":
          updateData.brand_name = editValues[field];
          break;
        case "brand_description":
          updateData.brand_description = editValues[field];
          break;
        case "phone_number":
          updateData.phone_number = parseInt(editValues[field], 10);
          if (isNaN(updateData.phone_number)) {
            toast.error("Please enter a valid phone number.");
            setLoading(false);
            return;
          }
          break;
        case "business_email":
          updateData.business_email = editValues[field];
          break;
        case "location":
          updateData.location = editValues[field];
          break;
        case "website_url":
          updateData.website_url = editValues[field] || null;
          break;
        case "niche":
          updateData.brand_reference = {
            ...brandProfile?.brandReference,
            niche: editValues[field],
          };
          break;
        default:
          break;
      }

      // Update brand profile using PUT /brand-profiles/{id}
      try {
        // Attempt the update - even if response is null/undefined, continue to refetch
        let updateResponse: BrandProfileResponse | null = null;
        try {
          updateResponse = await brandProfileApi.update(
            brandProfileId,
            updateData,
          );
          console.log("Update API response:", updateResponse);
        } catch (updateErr: any) {
          // If update fails but might have still succeeded on server, try to refetch
          console.warn(
            "Update API call had issues, but attempting to refetch:",
            updateErr,
          );
          // Don't throw here - let's try to refetch first
        }

        // Always refetch after update to get the latest data
        // This handles cases where PUT returns null, different structure, or just success message
        const refreshed = await brandProfileApi.getById(brandProfileId);
        console.log("Refreshed profile after update:", refreshed);

        if (refreshed && refreshed.id) {
          // Ensure ID is stored in cookies
          setBrandProfileId(refreshed.id);
          setBrandProfile(refreshed);
          setEditingField(null);
          setEditValues({});
          toast.success("Profile updated successfully!");
        } else {
          // If refetch also fails, show the original update error if available
          if (updateResponse === null) {
            throw new Error(
              "Failed to update profile: Update request returned no data and refetch failed",
            );
          }
          throw new Error("Failed to retrieve updated profile data");
        }
      } catch (updateError: any) {
        console.error("Update process error:", updateError);
        // Re-throw to be caught by outer catch block
        throw updateError;
      }
    } catch (err: any) {
      console.error("Error updating brand profile:", err);
      if (err.errors) {
        // Display validation errors
        Object.entries(err.errors).forEach(
          ([field, messages]: [string, any]) => {
            messages.forEach((msg: string) => {
              toast.error(`${field}: ${msg}`);
            });
          },
        );
      } else {
        toast.error(
          err.message ||
            err.error ||
            "Failed to update profile. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel edit
  const handleCancel = () => {
    setEditingField(null);
    setEditValues({});
  };

  // Get social media platform name from URL
  const getPlatformName = (url: string | null): string => {
    if (!url) return "";
    if (url.includes("instagram")) return "Instagram";
    if (url.includes("facebook")) return "Facebook";
    if (url.includes("youtube")) return "YouTube";
    if (url.includes("tiktok")) return "TikTok";
    if (url.includes("twitter") || url.includes("x.com")) return "Twitter";
    if (url.includes("snapchat")) return "Snapchat";
    if (url.includes("linkedin")) return "LinkedIn";
    return "Social Media";
  };

  if (loading && !brandProfile && !influencerProfile) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-400 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error && !brandProfile && !influencerProfile) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bg-white py-8 px-6 sm:px-10 rounded-2xl shadow-lg w-full  text-center">
            <h1 className="text-2xl sm:text-3xl font-medium mb-8 text-gray-900">
              {error}
            </h1>
            <h2 className="text-2xl sm:text-3xl font-medium mb-8 text-gray-900">
              Choose an account type
            </h2>

            {/* if the user is signed up already in AccountSetup page, show the button to continue as guest */}
            {getAuthToken() && (
              <div className="flex flex-col max-w-md mx-auto gap-4 mt-4">
                <button
                  // navigate to home page
                  onClick={() => navigate("/")}
                  type="button"
                  className="w-full px-4 py-3 font-semibold text-lg sm:text-xl text-white rounded-lg bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform hover:scale-105"
                >
                  Continue as Guest
                </button>
                <button
                  onClick={() => navigate("/brand")}
                  type="button"
                  className="w-full px-4 py-3 font-semibold text-lg sm:text-xl text-white rounded-lg bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform hover:scale-105"
                >
                  I’m a Brand
                </button>
                <button
                  onClick={() => navigate("/InfluencerInformation")}
                  type="button"
                  className="w-full px-4 py-3 font-semibold text-lg sm:text-xl text-white rounded-lg bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform hover:scale-105"
                >
                  I’m an Influencer
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // If user is an influencer, show influencer profile
  if (userType === "influencer" && influencerProfile) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-4">
          <Link to="/" className="text-orange-400">
            Home
          </Link>{" "}
          /{" "}
          <Link to="/AccountSetting" className="text-orange-400">
            Account Setting
          </Link>
        </p>

        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          Account Setting
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-6 px-16 py-8">
          {/* Left Column */}
          <div className="flex-1 flex flex-col gap-4">
            {/* Profile Account card */}
            <div className="bg-white shadow-sm rounded-2xl p-4">
              <div className="flex items-center justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full bg-[#FAFAFA] rounded-xl">
                <span className="font-medium text-gray-900">Influencer Profile</span>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical size={18} />
                </button>
              </div>

              {/* Photos */}
              <div className="px-2 mb-6">
                <p className="text-sm text-gray-700 mb-3">Photo</p>
                <div className="relative">
                  {influencerProfile.influencerImageUrl ? (
                    <img 
                      src={influencerProfile.influencerImageUrl} 
                      alt="Influencer"
                      className="h-44 w-full object-cover bg-gray-200 rounded-xl"
                    />
                  ) : (
                    <div className="h-44 w-full bg-gray-200 rounded-xl" />
                  )}
                </div>
              </div>

              {/* Name as in ID */}
              <div className="flex text-gray-900 items-start gap-5 mt-10">
                <div className="relative w-full flex flex-col">
                  <label className="mb-2 text-[#010101DE] font-[400] text-[16px]">
                    Name (as in ID)
                  </label>
                  <User className="absolute left-3 bottom-2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={influencerProfile.nameAsInId || ""}
                    readOnly
                    className="w-full border-1 border-pink-300 rounded-full px-10 py-5 focus:outline-none"
                  />
                </div>
              </div>

              {/* Platform Name */}
              <div className="flex text-gray-900 items-start gap-5 mt-6">
                <div className="relative w-full flex flex-col">
                  <label className="mb-2 text-[#010101DE] font-[400] text-[16px]">
                    Name on Platform
                  </label>
                  <User className="absolute left-3 bottom-2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={influencerProfile.nameOnPlatform || ""}
                    readOnly
                    className="w-full border-1 border-pink-300 rounded-full px-10 py-5 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
              <div className="flex items-center bg-[#FAFAFA] justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full">
                <span className="font-medium">Location</span>
              </div>
              <div className="flex items-center justify-between w-full">
                <p className="text-gray-500 mt-1">
                  {influencerProfile.location || "N/A"}
                </p>
                <MapPin className="text-gray-400 ml-4" size={20} />
              </div>
            </div>

            {/* Demographics */}
            <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
              <div className="flex items-center bg-[#FAFAFA] justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full">
                <span className="font-medium">Demographics</span>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Age:</span>
                  <span className="text-gray-600">{influencerProfile.age || "N/A"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Gender:</span>
                  <span className="text-gray-600">{influencerProfile.gender || "N/A"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Language:</span>
                  <span className="text-gray-600">{influencerProfile.language || "N/A"}</span>
                </div>
              </div>
            </div>

            {/* Niche */}
            <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
              <div className="flex items-center justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full bg-[#FAFAFA]">
                <span className="font-medium">Niche</span>
              </div>
              <div className="flex items-center justify-between w-full">
                <p className="text-gray-500 mt-1">
                  {influencerProfile.niche || "No niche selected"}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Working Accounts */}
          <div className="flex-1 bg-white text-gray-900 shadow-sm rounded-lg p-4">
            <div className="flex items-center justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full bg-[#FAFAFA]">
              <span className="font-medium">Working Accounts</span>
            </div>
            <div className="flex flex-col gap-4">
              {/* Instagram */}
              {influencerProfile.workingAccount?.instagramUsername && (
                <div className="py-5 px-2 border-b border-gray-200">
                  <p className="font-medium">Instagram</p>
                  <p className="text-gray-500 text-sm">@{influencerProfile.workingAccount.instagramUsername}</p>
                  <p className="text-gray-500 text-sm">Followers: {influencerProfile.workingAccount.instagramFollowersNumber?.toLocaleString() || "N/A"}</p>
                  <p className="text-gray-500 text-sm">Posts: {influencerProfile.workingAccount.instagramNumberOfPosts || "N/A"}</p>
                </div>
              )}
              
              {/* TikTok */}
              {influencerProfile.workingAccount?.tiktokUsername && (
                <div className="py-5 px-2 border-b border-gray-200">
                  <p className="font-medium">TikTok</p>
                  <p className="text-gray-500 text-sm">@{influencerProfile.workingAccount.tiktokUsername}</p>
                  <p className="text-gray-500 text-sm">Followers: {influencerProfile.workingAccount.tiktokFollowersNumber?.toLocaleString() || "N/A"}</p>
                  <p className="text-gray-500 text-sm">Posts: {influencerProfile.workingAccount.tiktokNumberOfPosts || "N/A"}</p>
                </div>
              )}
              
              {/* YouTube */}
              {influencerProfile.workingAccount?.youtubeChannelName && (
                <div className="py-5 px-2 border-b border-gray-200">
                  <p className="font-medium">YouTube</p>
                  <p className="text-gray-500 text-sm">{influencerProfile.workingAccount.youtubeChannelName}</p>
                  <p className="text-gray-500 text-sm">Subscribers: {influencerProfile.workingAccount.youtubeSubscribersNumber?.toLocaleString() || "N/A"}</p>
                  <p className="text-gray-500 text-sm">Videos: {influencerProfile.workingAccount.youtubeNumberOfVideos || "N/A"}</p>
                </div>
              )}
              
              {/* Facebook */}
              {influencerProfile.workingAccount?.facebookPageName && (
                <div className="py-5 px-2">
                  <p className="font-medium">Facebook</p>
                  <p className="text-gray-500 text-sm">{influencerProfile.workingAccount.facebookPageName}</p>
                  <p className="text-gray-500 text-sm">Followers: {influencerProfile.workingAccount.facebookFollowersNumber?.toLocaleString() || "N/A"}</p>
                  <p className="text-gray-500 text-sm">Posts: {influencerProfile.workingAccount.facebookNumberOfPosts || "N/A"}</p>
                </div>
              )}
              
              {/* No working accounts */}
              {!influencerProfile.workingAccount && (
                <p className="text-gray-500 text-center py-8">No working accounts added</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Brand profile view
  const socialMedia = brandProfile?.brandSocialMedia?.[0] || {
    instagramUrl: null,
    facebookUrl: null,
    youtubeUrl: null,
    tiktokUrl: null,
    twitterUrl: null,
    snapchatUrl: null,
    linkedinUrl: null,
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        <Link to="/" className="text-orange-400">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/AccountSetting" className="text-orange-400">
          Account Setting
        </Link>
      </p>

      <h1 className="text-xl font-semibold text-gray-900 mb-6">
        Account Setting
      </h1>
      <div className="flex flex-col lg:flex-row gap-6 px-16 py-8">
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Profile Account card */}
          <div className="bg-white shadow-sm rounded-2xl p-4">
            <div className="flex items-center justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full bg-[#FAFAFA] rounded-xl">
              <span className="font-medium text-gray-900">Profile Account</span>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={18} />
              </button>
            </div>

            {/* Photos */}
            <div className="px-2 mb-6">
              <p className="text-sm text-gray-700 mb-3">Photos</p>
              <div className="relative">
                <div className="h-44 w-full bg-gray-200 rounded-xl" />
                <button
                  type="button"
                  className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white shadow flex items-center justify-center text-gray-500"
                >
                  <Pencil size={14} />
                </button>
                <div className="absolute -bottom-8 left-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gray-300 border-4 border-white shadow" />
                    <button
                      type="button"
                      className="absolute -right-1 -bottom-1 h-6 w-6 rounded-full bg-white shadow flex items-center justify-center text-gray-500"
                    >
                      <Pencil size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Name */}
            <div className="flex text-gray-900 items-start gap-5 mt-10">
              <div className="relative w-full flex flex-col">
                <label
                  htmlFor="brandName"
                  className="mb-2 text-[#010101DE] font-[400] text-[16px]"
                >
                  Brand name
                </label>
                <User className="absolute left-3 bottom-2 transform -translate-y-1/2 text-gray-400" />
                {editingField === "brand_name" ? (
                  <div className="flex gap-2 w-full">
                    <input
                      id="brandName"
                      type="text"
                      value={editValues.brand_name || ""}
                      onChange={(e) =>
                        setEditValues({ brand_name: e.target.value })
                      }
                      className="w-full text-gray-900 border-1 border-pink-300 rounded-full px-10 py-5 focus:outline-none"
                    />
                    <button
                      onClick={() => handleSave("brand_name")}
                      className="bg-green-500 text-white rounded-2xl px-6 py-5 hover:bg-green-600"
                      disabled={loading}
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-400 text-white rounded-2xl px-6 py-5 hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <input
                    id="brandName"
                    type="text"
                    value={brandProfile?.brandName || ""}
                    readOnly
                    className="w-full border-1 border-pink-300 rounded-full px-10 py-5 focus:outline-none"
                  />
                )}
              </div>
              {editingField !== "brand_name" && (
                <button
                  onClick={() =>
                    handleEdit("brand_name", brandProfile?.brandName || "")
                  }
                  className="self-end bg-orange-400 text-white rounded-2xl px-6 py-5 hover:bg-orange-500"
                >
                  Edit
                </button>
              )}
            </div>

            {/* Brand Description */}
            <div className="mt-6 text-gray-900">
              <div className="flex items-start gap-5">
                <div className="w-full flex flex-col">
                  <label className="mb-2 text-[#010101DE] font-[400] text-[16px]">
                    Brand Description
                  </label>
                  {editingField === "brand_description" ? (
                    <div className="flex gap-2 w-full">
                      <textarea
                        value={editValues.brand_description || ""}
                        onChange={(e) =>
                          setEditValues({
                            brand_description: e.target.value,
                          })
                        }
                        className="w-full text-gray-900 border-1 border-pink-300 rounded-lg px-4 py-3 focus:outline-none"
                        rows={3}
                      />
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => handleSave("brand_description")}
                          className="bg-green-500 text-white rounded-2xl px-6 py-3 hover:bg-green-600"
                          disabled={loading}
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-gray-400 text-white rounded-2xl px-6 py-3 hover:bg-gray-500"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="flex-1 text-gray-600 border-1 border-pink-300 rounded-lg px-4 py-3">
                        {brandProfile?.brandDescription || ""}
                      </div>
                      <button
                        onClick={() =>
                          handleEdit(
                            "brand_description",
                            brandProfile?.brandDescription || "",
                          )
                        }
                        className="bg-orange-400 text-white rounded-2xl px-6 py-3 hover:bg-orange-500"
                      >
                        Edit
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Business Email */}
          <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
            <div className="flex items-center bg-[#FAFAFA] justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full">
              <span className="font-medium">Business Email</span>
              {editingField === "business_email" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave("business_email")}
                    className="bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600"
                    disabled={loading}
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-400 text-white px-4 py-2 rounded-2xl hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() =>
                    handleEdit(
                      "business_email",
                      brandProfile?.businessEmail || "",
                    )
                  }
                  className="bg-orange-400 text-white px-8 py-3 rounded-2xl hover:bg-orange-500"
                >
                  {brandProfile?.businessEmail ? "Edit" : "Add"}
                </button>
              )}
            </div>
            <div className="flex items-center justify-between w-full">
              {editingField === "business_email" ? (
                <input
                  type="email"
                  value={editValues.business_email || ""}
                  onChange={(e) =>
                    setEditValues({ business_email: e.target.value })
                  }
                  className="flex-1 border-1 border-pink-300 rounded-full px-4 py-3 focus:outline-none"
                />
              ) : (
                <p className="text-gray-500 mt-1">
                  {brandProfile?.businessEmail || "N/A"}
                </p>
              )}
              <Mail className="text-gray-400 ml-4" size={20} />
            </div>
          </div>

          {/* Phone */}
          <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
            <div className="flex items-center bg-[#FAFAFA] justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full">
              <span className="font-medium">Phone</span>
              {editingField === "phone_number" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave("phone_number")}
                    className="bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600"
                    disabled={loading}
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-400 text-white px-4 py-2 rounded-2xl hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() =>
                    handleEdit("phone_number", brandProfile?.phoneNumber || "")
                  }
                  className="bg-orange-400 text-white px-8 py-3 rounded-2xl hover:bg-orange-500"
                >
                  {brandProfile?.phoneNumber ? "Edit" : "Add"}
                </button>
              )}
            </div>
            <div className="flex items-center justify-between w-full">
              {editingField === "phone_number" ? (
                <input
                  type="tel"
                  value={editValues.phone_number || ""}
                  onChange={(e) =>
                    setEditValues({ phone_number: e.target.value })
                  }
                  className="flex-1 border-1 border-pink-300 rounded-full px-4 py-3 focus:outline-none"
                />
              ) : (
                <p className="text-gray-500 mt-1">
                  {brandProfile?.phoneNumber || "N/A"}
                </p>
              )}
              <Phone className="text-gray-400 ml-4" size={20} />
            </div>
          </div>

          {/* Location */}
          <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
            <div className="flex items-center bg-[#FAFAFA] justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full">
              <span className="font-medium">Location</span>
              {editingField === "location" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave("location")}
                    className="bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600"
                    disabled={loading}
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-400 text-white px-4 py-2 rounded-2xl hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() =>
                    handleEdit("location", brandProfile?.location || "")
                  }
                  className="bg-orange-400 text-white px-8 py-3 rounded-2xl hover:bg-orange-500"
                >
                  {brandProfile?.location ? "Edit" : "Add"}
                </button>
              )}
            </div>
            <div className="flex items-center justify-between w-full">
              {editingField === "location" ? (
                <input
                  type="text"
                  value={editValues.location || ""}
                  onChange={(e) => setEditValues({ location: e.target.value })}
                  className="flex-1 border-1 border-pink-300 rounded-full px-4 py-3 focus:outline-none"
                />
              ) : (
                <p className="text-gray-500 mt-1">
                  {brandProfile?.location || "N/A"}
                </p>
              )}
              <MapPin className="text-gray-400 ml-4" size={20} />
            </div>
          </div>

          {/* Niche */}
          <div className="bg-white text-gray-900 shadow-sm rounded-lg p-4">
            <div className="flex items-center justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full bg-[#FAFAFA]">
              <span className="font-medium">Niche</span>
              {editingField === "niche" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave("niche")}
                    className="bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600"
                    disabled={loading}
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-400 text-white px-4 py-2 rounded-2xl hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() =>
                    handleEdit(
                      "niche",
                      brandProfile?.brandReference?.niche || [],
                    )
                  }
                  className="bg-orange-400 text-white px-8 py-3 rounded-2xl hover:bg-orange-500"
                >
                  Edit
                </button>
              )}
            </div>
            <div className="flex items-center justify-between w-full">
              {editingField === "niche" ? (
                <textarea
                  value={
                    Array.isArray(editValues.niche)
                      ? editValues.niche.join(", ")
                      : editValues.niche || ""
                  }
                  onChange={(e) =>
                    setEditValues({
                      niche: e.target.value.split(",").map((s) => s.trim()),
                    })
                  }
                  className="flex-1 border-1 border-pink-300 rounded-lg px-4 py-3 focus:outline-none"
                  placeholder="Enter niches separated by commas"
                />
              ) : (
                <p className="text-gray-500 mt-1">
                  {brandProfile?.brandReference?.niche?.join(", ") ||
                    "No niche selected"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Social Media Accounts */}
        <div className="flex-1 bg-white text-gray-900 shadow-sm rounded-lg p-4">
          <div className="flex items-center justify-between mb-6 border-b-1 border-black/20 px-4 py-6 w-full bg-[#FAFAFA]">
            <span className="font-medium">Social Pages</span>
          </div>
          <div className="flex flex-col gap-1">
            {/* Instagram */}
            <div className="flex justify-between items-start py-5 px-2">
              <div>
                <p className="font-medium">Instagram</p>
                <p className="text-gray-500 text-sm">
                  {socialMedia.instagramUrl ? socialMedia.instagramUrl : "—"}
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={18} />
              </button>
            </div>
            {/* Facebook */}
            <div className="flex justify-between items-start py-5 px-2">
              <div>
                <p className="font-medium">Facebook</p>
                <p className="text-gray-500 text-sm">
                  {socialMedia.facebookUrl ? socialMedia.facebookUrl : "—"}
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={18} />
              </button>
            </div>
            {/* Twitter */}
            <div className="flex justify-between items-start py-5 px-2">
              <div>
                <p className="font-medium">Twitter</p>
                <p className="text-gray-500 text-sm">
                  {socialMedia.twitterUrl ? socialMedia.twitterUrl : "—"}
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={18} />
              </button>
            </div>
            {/* Snap Chat */}
            <div className="flex justify-between items-start py-5 px-2">
              <div>
                <p className="font-medium">Snap Shat</p>
                <p className="text-gray-500 text-sm">
                  {socialMedia.snapchatUrl ? socialMedia.snapchatUrl : "—"}
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={18} />
              </button>
            </div>
            {/* TikTok */}
            <div className="flex justify-between items-start py-5 px-2">
              <div>
                <p className="font-medium">TiTOK</p>
                <p className="text-gray-500 text-sm">
                  {socialMedia.tiktokUrl ? socialMedia.tiktokUrl : "—"}
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={18} />
              </button>
            </div>
            {/* Website URL */}
            <div className="flex justify-between items-start py-5 px-2">
              <div className="w-full">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">Website URL</p>
                    {editingField === "website_url" ? (
                      <div className="flex items-center gap-2 mt-2">
                        <input
                          type="url"
                          value={editValues.website_url || ""}
                          onChange={(e) =>
                            setEditValues({ website_url: e.target.value })
                          }
                          className="flex-1 border-1 border-pink-300 rounded-full px-4 py-3 focus:outline-none"
                          placeholder="https://example.com"
                        />
                        <button
                          onClick={() => handleSave("website_url")}
                          className="bg-green-500 text-white px-4 py-2 rounded-2xl hover:bg-green-600"
                          disabled={loading}
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-gray-400 text-white px-4 py-2 rounded-2xl hover:bg-gray-500"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">
                        {brandProfile?.websiteUrl
                          ? brandProfile.websiteUrl
                          : "—"}
                      </p>
                    )}
                  </div>
                  {editingField !== "website_url" && (
                    <button
                      className="text-gray-400 hover:text-gray-600"
                      onClick={() =>
                        handleEdit(
                          "website_url",
                          brandProfile?.websiteUrl || "",
                        )
                      }
                    >
                      <MoreVertical size={18} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
