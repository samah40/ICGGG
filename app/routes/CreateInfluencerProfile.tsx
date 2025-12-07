import { useState } from "react";
import { influencerProfileApi, type InfluencerProfileData } from "~/services/api";

export default function CreateInfluencerProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<InfluencerProfileData>({
    name_as_in_id: "",
    name_on_platform: "",
    date_of_birth: "",
    nationality: "",
    id_type: "",
    id_number: "",
    niche: "",
    location: "",
    age: "",
    gender: "",
    language: "",
    id_photo_front_url: "",
    id_photo_back_url: "",
    influencer_image_url: "",
    working_account: {
      instagram_username: "",
      instagram_number_of_posts: 0,
      instagram_account_link: "",
      instagram_followers_number: 0,
      tiktok_username: "",
      tiktok_number_of_posts: 0,
      tiktok_account_link: "",
      tiktok_followers_number: 0,
      youtube_channel_name: "",
      youtube_number_of_videos: 0,
      youtube_channel_link: "",
      youtube_subscribers_number: 0,
      facebook_page_name: "",
      facebook_number_of_posts: 0,
      facebook_page_link: "",
      facebook_followers_number: 0,
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleWorkingAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      working_account: {
        ...prev.working_account!,
        [name]: name.includes("number") || name.includes("followers") || name.includes("posts") || name.includes("videos") || name.includes("subscribers")
          ? parseInt(value) || 0
          : value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Remove empty strings from working_account
      const cleanedWorkingAccount = formData.working_account
        ? Object.fromEntries(
            Object.entries(formData.working_account).filter(
              ([_, value]) => value !== "" && value !== 0
            )
          )
        : undefined;

      // Build the final data object with proper typing
      const finalData: InfluencerProfileData = {
        // Required fields
        name_as_in_id: formData.name_as_in_id,
        name_on_platform: formData.name_on_platform,
        date_of_birth: formData.date_of_birth,
        nationality: formData.nationality,
        id_type: formData.id_type,
        id_number: formData.id_number,
        niche: formData.niche,
        location: formData.location,
        age: formData.age,
        gender: formData.gender,
        language: formData.language,
        // Optional fields - only include if not empty
        ...(formData.id_photo_front_url && { id_photo_front_url: formData.id_photo_front_url }),
        ...(formData.id_photo_back_url && { id_photo_back_url: formData.id_photo_back_url }),
        ...(formData.influencer_image_url && { influencer_image_url: formData.influencer_image_url }),
        // Working account - only include if has data
        ...(cleanedWorkingAccount && Object.keys(cleanedWorkingAccount).length > 0 && { 
          working_account: cleanedWorkingAccount as InfluencerProfileData['working_account']
        }),
      };

      const response = await influencerProfileApi.create(finalData);
      console.log("Influencer profile created successfully:", response);
      setSuccess(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        setSuccess(false);
        // Optionally redirect or reset form
      }, 3000);
    } catch (err: any) {
      console.error("Error creating influencer profile:", err);
      setError(err?.message || err?.error || "Failed to create influencer profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Create Influencer Profile</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          Influencer profile created successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name as in ID *</label>
              <input
                type="text"
                name="name_as_in_id"
                value={formData.name_as_in_id}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Name on Platform *</label>
              <input
                type="text"
                name="name_on_platform"
                value={formData.name_on_platform}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Date of Birth *</label>
              <input
                type="date"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Nationality *</label>
              <input
                type="text"
                name="nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">ID Type *</label>
              <select
                name="id_type"
                value={formData.id_type}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Select ID Type</option>
                <option value="passport">Passport</option>
                <option value="national_id">National ID</option>
                <option value="drivers_license">Driver's License</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">ID Number *</label>
              <input
                type="text"
                name="id_number"
                value={formData.id_number}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Niche *</label>
              <input
                type="text"
                name="niche"
                value={formData.niche}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="e.g., Fashion, Tech, Food"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Age *</label>
              <input
                type="text"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Language *</label>
              <input
                type="text"
                name="language"
                value={formData.language}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Instagram */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Instagram</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                name="instagram_username"
                value={formData.working_account?.instagram_username}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Number of Posts</label>
              <input
                type="number"
                name="instagram_number_of_posts"
                value={formData.working_account?.instagram_number_of_posts}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Account Link</label>
              <input
                type="url"
                name="instagram_account_link"
                value={formData.working_account?.instagram_account_link}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Followers</label>
              <input
                type="number"
                name="instagram_followers_number"
                value={formData.working_account?.instagram_followers_number}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* TikTok */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">TikTok</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                name="tiktok_username"
                value={formData.working_account?.tiktok_username}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Number of Posts</label>
              <input
                type="number"
                name="tiktok_number_of_posts"
                value={formData.working_account?.tiktok_number_of_posts}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Account Link</label>
              <input
                type="url"
                name="tiktok_account_link"
                value={formData.working_account?.tiktok_account_link}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Followers</label>
              <input
                type="number"
                name="tiktok_followers_number"
                value={formData.working_account?.tiktok_followers_number}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* YouTube */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">YouTube</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Channel Name</label>
              <input
                type="text"
                name="youtube_channel_name"
                value={formData.working_account?.youtube_channel_name}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Number of Videos</label>
              <input
                type="number"
                name="youtube_number_of_videos"
                value={formData.working_account?.youtube_number_of_videos}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Channel Link</label>
              <input
                type="url"
                name="youtube_channel_link"
                value={formData.working_account?.youtube_channel_link}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subscribers</label>
              <input
                type="number"
                name="youtube_subscribers_number"
                value={formData.working_account?.youtube_subscribers_number}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Facebook */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Facebook</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Page Name</label>
              <input
                type="text"
                name="facebook_page_name"
                value={formData.working_account?.facebook_page_name}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Number of Posts</label>
              <input
                type="number"
                name="facebook_number_of_posts"
                value={formData.working_account?.facebook_number_of_posts}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Page Link</label>
              <input
                type="url"
                name="facebook_page_link"
                value={formData.working_account?.facebook_page_link}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Followers</label>
              <input
                type="number"
                name="facebook_followers_number"
                value={formData.working_account?.facebook_followers_number}
                onChange={handleWorkingAccountChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Creating..." : "Create Influencer Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
