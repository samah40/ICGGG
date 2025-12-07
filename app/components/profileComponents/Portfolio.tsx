import React from "react";
import { Film, Image, Video, Users } from "lucide-react";
import InfluencerVideoCard from "~/components/marketplaceComponents/InfluencerVideoCard";

interface PortfolioProps {
  influencer: any;
  contentType: "story" | "post" | "reel" | "video";
  setContentType: (type: "story" | "post" | "reel" | "video") => void;
  handleVideoChange: (influencerId: number, videoIndex: number) => void;
}

export default function Portfolio({
  influencer,
  contentType,
  setContentType,
  handleVideoChange,
}: PortfolioProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Portfolio</h2>
          {/* Primary Content Type Badge */}
          <span className="px-4 py-1.5 bg-gradient-to-r from-pink-100 to-orange-100 text-pink-700 rounded-full text-sm font-medium">
            Specializes in {influencer.contentType}
          </span>
        </div>

        {/* Content Type Tabs */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <button
            onClick={() => setContentType("reel")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
              contentType === "reel"
                ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Film className="w-4 h-4" />
            Reels
          </button>
          <button
            onClick={() => setContentType("post")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
              contentType === "post"
                ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Image className="w-4 h-4" />
            Posts
          </button>
          <button
            onClick={() => setContentType("story")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
              contentType === "story"
                ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Users className="w-4 h-4" />
            Stories
          </button>
          <button
            onClick={() => setContentType("video")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
              contentType === "video"
                ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Video className="w-4 h-4" />
            Videos
          </button>
        </div>

        {/* Content Type Description */}
        <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl border border-pink-100">
          <p className="text-gray-700 text-sm">
            <span className="font-semibold text-gray-900">
              {contentType === "reel" && "📱 Reels: "}
              {contentType === "post" && "📸 Posts: "}
              {contentType === "story" && "⚡ Stories: "}
              {contentType === "video" && "🎬 Videos: "}
            </span>
            {contentType === "reel" &&
              "Short-form vertical videos optimized for maximum social media engagement and virality"}
            {contentType === "post" &&
              "High-quality static images with professional photography and creative storytelling"}
            {contentType === "story" &&
              "Authentic, behind-the-scenes moments perfect for time-sensitive campaigns"}
            {contentType === "video" &&
              "Long-form content ideal for in-depth product reviews and tutorials"}
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {influencer.videos.map((video: any, index: number) => {
            // Create a temporary influencer object for each video card
            const videoInfluencer = {
              ...influencer,
              currentVideoIndex: index,
              videos: influencer.videos,
            };

            return (
              <div key={video.id} className="w-full">
                <InfluencerVideoCard
                  influencer={videoInfluencer}
                  onVideoChange={handleVideoChange}
                />
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {influencer.videos.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Film className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {contentType}s available
            </h3>
            <p className="text-gray-500">
              This influencer hasn't uploaded any {contentType} content yet.
            </p>
          </div>
        )}

        {/* Stats Bar */}
        {influencer.videos.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className="font-medium">
                Total {contentType}s: {influencer.videos.length}
              </span>
              <span>
                Average engagement: {influencer.platformMetrics.engagementRate}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
