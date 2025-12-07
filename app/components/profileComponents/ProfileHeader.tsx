import React from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, MapPin, Globe, MessageCircle } from "lucide-react";

interface ProfileHeaderProps {
  influencer: {
    name: string;
    username: string;
    profileImage: string;
    location: string;
    language: string;
  };
}

export default function ProfileHeader({ influencer }: ProfileHeaderProps) {
  const navigate = useNavigate();

  const bio =
    "Exploring the world through a lens of luxury, wellness, and style. I partner with brands that value authenticity andhigh-quality storytelling to create content that inspires and converts.";

  const categories = [
    { name: "Lifestyle", color: "bg-pink-100 text-pink-700" },
    { name: "Travel", color: "bg-blue-100 text-blue-700" },
    { name: "Wellness", color: "bg-orange-100 text-orange-700" },
    { name: "Fashion", color: "bg-blue-100 text-blue-700" },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-100 to-gray-50 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button and Profile Info */}
        <div className="flex flex-col md:flex-row items-start gap-6 mb-6">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="mt-2 p-2 hover:bg-gray-200 rounded-full transition-colors hidden md:block"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <div className="flex items-center gap-4 w-full md:w-auto">
             {/* Mobile Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors md:hidden"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            
            {/* Profile Image with Gradient Border */}
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 p-1">
                <img
                  src={influencer.profileImage}
                  alt={influencer.name}
                  className="w-full h-full rounded-full object-cover border-4 border-white"
                />
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="flex-1 w-full">
            <div className="flex flex-col md:flex-row items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                  {influencer.name}
                </h1>
                <p className="text-base md:text-lg text-gray-600 mb-3">
                  @{influencer.username}
                </p>

                {/* Location and Languages */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{influencer.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    <span>{influencer.language} English</span>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-700 max-w-3xl mb-4 leading-relaxed text-sm md:text-base">
                  {bio}
                </p>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <span
                      key={category.name}
                      className={`px-3 py-1 md:px-4 md:py-1.5 rounded-full text-xs md:text-sm font-medium ${category.color}`}
                    >
                      {category.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Available Status */}
              <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 md:px-4 md:py-2 rounded-full self-start md:self-auto">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium text-sm md:text-base">Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Message Button */}
        {/* Message Button */}
        <div className="flex flex-col md:flex-row gap-4 justify-end mt-6 md:mt-0">
          <button
            onClick={() => navigate("/messages")}
            className="w-full md:w-auto bg-gradient-to-r from-pink-500 cursor-pointer hover:scale-105 transition-all duration-300 via-red-500 to-orange-500 text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Message
          </button>
          <button
            onClick={() => navigate("/campaign-request")}
            className="w-full md:w-auto bg-gradient-to-r cursor-pointer hover:scale-105 transition-all duration-300 border-2 border-gray-300 text-gray-900 px-8 py-3 rounded-xl font-medium hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            send request
          </button>
        </div>
      </div>
    </div>
  );
}
