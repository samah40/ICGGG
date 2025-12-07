import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronDown,
  DollarSign,
  Calendar,
  Upload,
} from "lucide-react";
import { Link } from "react-router";

// Type Definitions
type Category =
  | "All"
  | "Fashion"
  | "Beauty"
  | "Tech"
  | "Fitness"
  | "Food"
  | "Travel";
type FollowersRange = "All" | "10K-100K" | "100K-500K" | "500K-1M" | "1M+";
type ContentType = "Reel" | "Video" | "Story" | "Post";
type Platform = "Tik Tok" | "Instagram" | "Facebook" | "Youtube";

interface Influencer {
  id: string;
  name: string;
  avatar: string;
  category: Category;
  followers: string;
  engagement: string;
  contentTypes: ContentType[];
  platforms: Platform[];
}

interface CampaignFormData {
  selectedInfluencers: string[];
  contentTypes: ContentType[];
  platforms: Platform[];
  budget: string;
  deadline: string;
  attachments: File[];
  specialInstructions: string;
}

// Mock Data
const mockInfluencers: Influencer[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fashion",
    followers: "65K followers",
    engagement: "4.2%",
    contentTypes: ["Reel", "Post", "Story"],
    platforms: ["Instagram", "Tik Tok"],
  },
  {
    id: "2",
    name: "Emma Davis",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fashion",
    followers: "75K followers",
    engagement: "4.2%",
    contentTypes: ["Video", "Post"],
    platforms: ["Youtube", "Facebook"],
  },
  {
    id: "3",
    name: "Olivia Brown",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fashion",
    followers: "85K followers",
    engagement: "4.2%",
    contentTypes: ["Reel", "Story"],
    platforms: ["Instagram"],
  },
  {
    id: "4",
    name: "Sophia Martinez",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fashion",
    followers: "95K followers",
    engagement: "4.2%",
    contentTypes: ["Reel", "Video", "Post"],
    platforms: ["Tik Tok", "Instagram", "Youtube"],
  },
  {
    id: "5",
    name: "Ava Wilson",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fashion",
    followers: "105K followers",
    engagement: "4.2%",
    contentTypes: ["Story", "Post"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "6",
    name: "Isabella Taylor",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fashion",
    followers: "115K followers",
    engagement: "4.2%",
    contentTypes: ["Reel", "Video"],
    platforms: ["Tik Tok", "Youtube"],
  },
  {
    id: "7",
    name: "Michael Chen",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    category: "Tech",
    followers: "240K followers",
    engagement: "5.1%",
    contentTypes: ["Video", "Post"],
    platforms: ["Youtube", "Instagram"],
  },
  {
    id: "8",
    name: "Emma Wilson",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    category: "Beauty",
    followers: "170K followers",
    engagement: "6.3%",
    contentTypes: ["Reel", "Story", "Post"],
    platforms: ["Instagram", "Tik Tok"],
  },
  {
    id: "9",
    name: "Alex Turner",
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop",
    category: "Fitness",
    followers: "85K followers",
    engagement: "7.2%",
    contentTypes: ["Video", "Reel"],
    platforms: ["Youtube", "Tik Tok", "Instagram"],
  },
  {
    id: "10",
    name: "Jessica Lee",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop",
    category: "Food",
    followers: "210K followers",
    engagement: "4.8%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "11",
    name: "John Doe",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Travel",
    followers: "134K followers",
    engagement: "4.2%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "12",
    name: "Jane Doe",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Fitness",
    followers: "145K followers",
    engagement: "4.2%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "13",
    name: "John Doe",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Beauty",
    followers: "134K followers",
    engagement: "4.2%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "14",
    name: "Jane Doe",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Tech",
    followers: "234K followers",
    engagement: "4.2%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "15",
    name: "John Doe",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Travel",
    followers: "345K followers",
    engagement: "4.2%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
  {
    id: "16",
    name: "Jane Doe",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    category: "Food",
    followers: "423K followers",
    engagement: "4.2%",
    contentTypes: ["Post", "Story", "Reel"],
    platforms: ["Instagram", "Facebook"],
  },
];

const CreateRequestContract: React.FC = () => {
  const [category, setCategory] = useState<Category>("All");
  const [followersRange, setFollowersRange] = useState<FollowersRange>("All");
  const [formData, setFormData] = useState<CampaignFormData>({
    selectedInfluencers: [],
    contentTypes: [],
    platforms: [],
    budget: "",
    deadline: "",
    attachments: [],
    specialInstructions: "",
  });
  const [visibleCount, setVisibleCount] = useState(6);

  // Get selected influencers' available content types and platforms
  const selectedInfluencersData = useMemo(() => {
    if (formData.selectedInfluencers.length === 0) return [];
    return mockInfluencers.filter((inf) =>
      formData.selectedInfluencers.includes(inf.id),
    );
  }, [formData.selectedInfluencers]);

  // Get union of all available content types and platforms from selected influencers
  const availableContentTypes = useMemo(() => {
    if (selectedInfluencersData.length === 0) return [];
    const types = new Set<ContentType>();
    selectedInfluencersData.forEach((inf) => {
      inf.contentTypes.forEach((type) => types.add(type));
    });
    return Array.from(types);
  }, [selectedInfluencersData]);

  const availablePlatforms = useMemo(() => {
    if (selectedInfluencersData.length === 0) return [];
    const platforms = new Set<Platform>();
    selectedInfluencersData.forEach((inf) => {
      inf.platforms.forEach((platform) => platforms.add(platform));
    });
    return Array.from(platforms);
  }, [selectedInfluencersData]);

  // Helper function to parse followers count
  const parseFollowers = (followersString: string): number => {
    const match = followersString.match(/(\d+)K/);
    if (match) {
      return parseInt(match[1]) * 1000;
    }
    return 0;
  };

  // Helper function to check if followers match the range
  const isInFollowersRange = (
    followersString: string,
    range: FollowersRange,
  ): boolean => {
    if (range === "All") return true;

    const count = parseFollowers(followersString);

    switch (range) {
      case "10K-100K":
        return count >= 10000 && count <= 100000;
      case "100K-500K":
        return count > 100000 && count <= 500000;
      case "500K-1M":
        return count > 500000 && count <= 1000000;
      case "1M+":
        return count > 1000000;
      default:
        return true;
    }
  };

  // Filter influencers based on category and followers range
  const filteredInfluencers = useMemo(() => {
    return mockInfluencers.filter((inf) => {
      const categoryMatch = category === "All" || inf.category === category;
      const followersMatch = isInFollowersRange(inf.followers, followersRange);
      return categoryMatch && followersMatch;
    });
  }, [category, followersRange]);

  const visibleInfluencers = filteredInfluencers.slice(0, visibleCount);
  const hasMore = visibleCount < filteredInfluencers.length;

  // Add this state for file handling
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string>("");

  // File validation function
  const validateFile = (file: File): string | null => {
    const maxSize = 20 * 1024 * 1024; // 20MB in bytes
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "video/mp4"];

    if (file.size > maxSize) {
      return `${file.name} is too large. Maximum size is 20MB.`;
    }

    if (!allowedTypes.includes(file.type)) {
      return `${file.name} has an invalid format. Only PNG, JPG, and MP4 are allowed.`;
    }

    return null;
  };

  // Handle file selection
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    setFileError("");
    const newFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const error = validateFile(file);

      if (error) {
        setFileError(error);
        return;
      }

      newFiles.push(file);
    }

    setUploadedFiles((prev) => [...prev, ...newFiles]);
    setFormData((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...newFiles],
    }));
  };

  // Handle drag and drop
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (!files) return;

    setFileError("");
    const newFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const error = validateFile(file);

      if (error) {
        setFileError(error);
        return;
      }

      newFiles.push(file);
    }

    setUploadedFiles((prev) => [...prev, ...newFiles]);
    setFormData((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...newFiles],
    }));
  };

  // Remove file
  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
    setFileError("");
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  // Toggle influencer selection (checkbox behavior)
  const toggleInfluencer = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedInfluencers: prev.selectedInfluencers.includes(id)
        ? prev.selectedInfluencers.filter((influencerId) => influencerId !== id)
        : [...prev.selectedInfluencers, id],
      // Reset content types and platforms when changing influencer selection
      contentTypes: [],
      platforms: [],
    }));
  };

  // Toggle content type
  const toggleContentType = (type: ContentType) => {
    setFormData((prev) => ({
      ...prev,
      contentTypes: prev.contentTypes.includes(type)
        ? prev.contentTypes.filter((t) => t !== type)
        : [...prev.contentTypes, type],
    }));
  };

  // Toggle platform
  const togglePlatform = (platform: Platform) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform],
    }));
  };

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, filteredInfluencers.length));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    alert("Request sent successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link
            to="/requests"
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Create Request / Send Contract
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Select Influencer */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Select Influencer
            </h2>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 appearance-none cursor-pointer"
                  >
                    <option value="All">All</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Tech">Tech</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Followers Range
                </label>
                <div className="relative">
                  <select
                    value={followersRange}
                    onChange={(e) =>
                      setFollowersRange(e.target.value as FollowersRange)
                    }
                    className="w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 appearance-none cursor-pointer"
                  >
                    <option value="All">All</option>
                    <option value="10K-100K">10K-100K</option>
                    <option value="100K-500K">100K-500K</option>
                    <option value="500K-1M">500K-1M</option>
                    <option value="1M+">1M+</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Influencers List */}
            <div className="space-y-3 mb-4 max-h-[1000px] overflow-scroll">
              {visibleInfluencers.map((influencer) => (
                <label
                  key={influencer.id}
                  className={`flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border ${
                    formData.selectedInfluencers.includes(influencer.id)
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <img
                      src={influencer.avatar}
                      alt={influencer.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {influencer.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {influencer.category} & Lifestyle ·{" "}
                        {influencer.followers}
                      </p>
                      <span className="inline-block px-2 py-0.5 bg-pink-100 text-pink-600 text-xs rounded mt-1 font-medium">
                        {influencer.engagement} Engagement
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    value={influencer.id}
                    checked={formData.selectedInfluencers.includes(
                      influencer.id,
                    )}
                    onChange={() => toggleInfluencer(influencer.id)}
                    className="sr-only"
                  />
                  <div
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      formData.selectedInfluencers.includes(influencer.id)
                        ? "border-pink-500 bg-pink-500"
                        : "border-gray-300"
                    }`}
                  >
                    {formData.selectedInfluencers.includes(influencer.id) && (
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                    )}
                  </div>
                </label>
              ))}
            </div>

            {/* Load More */}
            {hasMore && (
              <button
                onClick={loadMore}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Load More Influencers
              </button>
            )}
          </div>

          {/* Right Panel - Campaign Details */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Campaign Details
            </h2>

            {/* Content Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Content Type
              </label>
              {availableContentTypes.length === 0 ? (
                <p className="text-sm text-gray-500 italic p-4 bg-gray-50 rounded-lg border border-gray-200">
                  Please select at least one influencer first to see available
                  content types
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {availableContentTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleContentType(type)}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        formData.contentTypes.includes(type)
                          ? "border-pink-500 bg-pink-50 text-pink-600"
                          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            formData.contentTypes.includes(type)
                              ? "border-pink-500 bg-pink-500"
                              : "border-gray-300"
                          }`}
                        >
                          {formData.contentTypes.includes(type) && (
                            <div className="w-2 h-2 bg-white rounded-sm"></div>
                          )}
                        </div>
                        {type}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Platforms */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Platforms
              </label>
              {availablePlatforms.length === 0 ? (
                <p className="text-sm text-gray-500 italic p-4 bg-gray-50 rounded-lg border border-gray-200">
                  Please select at least one influencer first to see available
                  platforms
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {availablePlatforms.map((platform) => (
                    <button
                      key={platform}
                      onClick={() => togglePlatform(platform)}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        formData.platforms.includes(platform)
                          ? "border-pink-500 bg-pink-50 text-pink-600"
                          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            formData.platforms.includes(platform)
                              ? "border-pink-500 bg-pink-500"
                              : "border-gray-300"
                          }`}
                        >
                          {formData.platforms.includes(platform) && (
                            <div className="w-2 h-2 bg-white rounded-sm"></div>
                          )}
                        </div>
                        {platform}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Budget */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, budget: e.target.value }))
                  }
                  placeholder="Budget"
                  className="w-full pl-10 pr-4 py-3 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            {/* Deadline */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                DeadLine
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      deadline: e.target.value,
                    }))
                  }
                  placeholder="DeadLine"
                  className="w-full pl-10 pr-4 py-3 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            {/* Attachments */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Attachments
              </label>

              <input
                type="file"
                id="file-upload"
                multiple
                accept="image/png,image/jpeg,image/jpg,video/mp4"
                onChange={handleFileSelect}
                className="hidden"
              />

              <label
                htmlFor="file-upload"
                onDragOver={(e) =>
                  handleDragOver(
                    e as unknown as React.DragEvent<HTMLDivElement>,
                  )
                }
                onDrop={(e) =>
                  handleDrop(e as unknown as React.DragEvent<HTMLDivElement>)
                }
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer block ${
                  fileError
                    ? "border-red-300 bg-red-50"
                    : "border-gray-300 hover:border-pink-500"
                }`}
              >
                <Upload
                  className={`w-12 h-12 mx-auto mb-3 ${fileError ? "text-red-400" : "text-gray-400"}`}
                />
                <p className="text-sm text-gray-600 mb-1">
                  <span className="text-pink-500 font-medium">
                    Upload a file
                  </span>{" "}
                  or drag and drop
                </p>
                <p className="text-xs text-gray-500">
                  PNG, JPG, MP4 up to 20MB
                </p>
              </label>

              {fileError && (
                <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{fileError}</p>
                </div>
              )}

              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          {file.type.startsWith("image/") ? (
                            <img
                              src={URL.createObjectURL(file)}
                              alt={file.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <Upload className="w-5 h-5 text-pink-600" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="ml-2 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-100 transition-colors flex-shrink-0"
                      >
                        <span className="text-red-500 text-lg">×</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Special Instructions */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Instructions
              </label>
              <textarea
                value={formData.specialInstructions}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specialInstructions: e.target.value,
                  }))
                }
                placeholder="Include hashtags, guidelines, key messages, and any other notes..."
                rows={4}
                className="w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              />
            </div>

            {/* Submit Button */}
            <Link to="/">
              <button
                onClick={handleSubmit}
                className="w-full py-4 hover:from-pink-900 hover:to-orange-900 cursor-pointer text-white rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
                style={{
                  background:
                    "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
                }}
              >
                Send Request
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequestContract;
