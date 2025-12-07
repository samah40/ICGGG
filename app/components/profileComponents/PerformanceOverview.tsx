import React from "react";
import {
  TrendingUp,
  Instagram,
  Facebook,
  Music,
  Users,
  Heart,
  Eye,
} from "lucide-react";

interface PerformanceOverviewProps {
  influencer: {
    socialMediaPlatforms: string[];
  };
  activeTab:
    | "All"
    | "Instagram"
    | "Facebook"
    | "TikTok"
    | "Youtube"
    | "Snapchat";
  setActiveTab: (
    tab: "All" | "Instagram" | "Facebook" | "TikTok" | "Youtube" | "Snapchat",
  ) => void;
  metrics: {
    followers: number;
    engagementRate: number;
    averageReach: number;
    followersGrowth: number;
    engagementGrowth: number;
    reachGrowth: number;
    activeCampaigns: number;
    completedCampaigns: number;
  };
  formatNumber: (num: number) => string;
}

export default function PerformanceOverview({
  influencer,
  activeTab,
  setActiveTab,
  metrics,
  formatNumber,
}: PerformanceOverviewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Performance Overview
        </h2>

        {/* Platform Tabs */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {/* All Tab - Always shown */}
          <button
            onClick={() => setActiveTab("All")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
              activeTab === "All"
                ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            All Platforms
          </button>

          {/* Dynamic Platform Tabs */}
          {influencer.socialMediaPlatforms.includes("Instagram") && (
            <button
              onClick={() => setActiveTab("Instagram")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                activeTab === "Instagram"
                  ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </button>
          )}

          {influencer.socialMediaPlatforms.includes("Facebook") && (
            <button
              onClick={() => setActiveTab("Facebook")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                activeTab === "Facebook"
                  ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Facebook className="w-4 h-4" />
              Facebook
            </button>
          )}

          {influencer.socialMediaPlatforms.includes("TikTok") && (
            <button
              onClick={() => setActiveTab("TikTok")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                activeTab === "TikTok"
                  ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Music className="w-4 h-4" />
              TikTok
            </button>
          )}

          {influencer.socialMediaPlatforms.includes("Youtube") && (
            <button
              onClick={() => setActiveTab("Youtube")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                activeTab === "Youtube"
                  ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Youtube
            </button>
          )}

          {influencer.socialMediaPlatforms.includes("Snapchat") && (
            <button
              onClick={() => setActiveTab("Snapchat")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                activeTab === "Snapchat"
                  ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3 0 .605-.153.605-.153.395-.17.804-.176 1.166.03.36.205.57.55.57.96 0 .38-.18.735-.51.925-.255.15-.552.25-.905.436-.353.187-.63.326-.905.466-.375.185-.655.382-.975.593-.313.208-.639.414-.985.615-.445.26-.854.514-1.26.761-.51.3-1.01.59-1.54.84-.36.17-.705.3-1.065.42-.36.12-.705.21-1.08.27-.36.06-.72.09-1.095.09-.87 0-1.575-.21-2.295-.45-.72-.24-1.44-.57-2.115-.96l-.225-.12c-.285-.15-.57-.315-.84-.465-.27-.15-.54-.315-.81-.465-.27-.15-.525-.285-.765-.405-.24-.12-.465-.225-.675-.315-.21-.09-.39-.15-.555-.21-.165-.06-.3-.09-.435-.12-.135-.03-.27-.045-.405-.045-.63 0-1.005.09-1.245.18-.24.09-.435.18-.63.3-.195.12-.375.24-.57.405-.195.165-.345.3-.465.42-.12.12-.24.225-.345.3-.105.075-.21.12-.3.12-.195 0-.36-.09-.465-.24-.105-.15-.165-.36-.165-.6 0-.27.06-.54.18-.81.12-.27.3-.51.525-.72.225-.21.48-.39.78-.54.3-.15.645-.24 1.035-.24.36 0 .705.075 1.05.195.345.12.675.285 1.005.48.33.195.63.405.93.63.3.225.585.45.855.675.27.225.51.42.735.585.225.165.435.3.63.405.195.105.36.15.48.15.105 0 .195-.03.285-.09.09-.06.165-.15.24-.27.075-.12.135-.255.165-.405.03-.15.045-.315.045-.495 0-.36-.06-.705-.18-1.035-.12-.33-.285-.63-.495-.915-.21-.285-.465-.54-.765-.765-.3-.225-.645-.405-1.035-.54-.39-.135-.81-.195-1.26-.195-.915 0-1.74.21-2.43.63-.69.42-1.26.99-1.68 1.68-.42.69-.63 1.5-.63 2.415 0 .99.24 1.86.69 2.625.45.765 1.08 1.38 1.86 1.845.78.465 1.68.705 2.685.705.75 0 1.455-.15 2.145-.42.69-.27 1.32-.645 1.875-1.125.555-.48 1.005-1.035 1.335-1.68.33-.645.495-1.335.495-2.085 0-.42-.06-.81-.18-1.185-.12-.375-.3-.705-.54-.99-.24-.285-.525-.51-.855-.675-.33-.165-.705-.255-1.125-.255-.3 0-.585.045-.855.135-.27.09-.51.21-.735.375-.225.165-.405.36-.555.585-.15.225-.225.48-.225.765 0 .3.09.57.27.81.18.24.435.405.765.495.3.075.6.135.915.165.315.03.63.045.945.045z" />
              </svg>
              Snapchat
            </button>
          )}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Followers Card */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <Users className="w-8 h-8 text-gray-700" />
              <span className="text-green-600 text-sm font-semibold">
                +{metrics.followersGrowth}%
              </span>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-1">
              {formatNumber(metrics.followers)}
            </div>
            <div className="text-gray-600 text-sm font-medium">Followers</div>
          </div>

          {/* Engagement Rate Card */}
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <Heart className="w-8 h-8 text-gray-700" />
              <span className="text-green-600 text-sm font-semibold">
                +{metrics.engagementGrowth}%
              </span>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-1">
              {metrics.engagementRate}%
            </div>
            <div className="text-gray-600 text-sm font-medium">
              Engagement Rate
            </div>
          </div>

          {/* Average Reach Card */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <Eye className="w-8 h-8 text-gray-700" />
              <span className="text-green-600 text-sm font-semibold">
                +{metrics.reachGrowth}%
              </span>
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-1">
              {formatNumber(metrics.averageReach)}
            </div>
            <div className="text-gray-600 text-sm font-medium">
              Average Reach
            </div>
          </div>

          {/* Campaign Status Card */}
          <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-gray-700" />
            </div>
            <div className="text-xl font-bold text-gray-900 mb-3">
              Campaign Status
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700 font-medium">Active</span>
                <span className="text-gray-900 font-bold">
                  {metrics.activeCampaigns}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700 font-medium">Completed</span>
                <span className="text-gray-900 font-bold">
                  {metrics.completedCampaigns}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
