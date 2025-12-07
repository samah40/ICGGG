import React, { useState, useRef } from "react";
import { Link } from "react-router";
import {
  Play,
  Volume2,
  VolumeX,
  BarChart3,
  Heart,
  Star,
  MapPin,
  Users,
  Globe,
  DollarSign,
  Tag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface InfluencerVideoCardProps {
  influencer: any;
  onVideoChange: (influencerId: number, videoIndex: number) => void;
}

const InfluencerVideoCard = ({
  influencer,
  onVideoChange,
}: InfluencerVideoCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(
    influencer.currentVideoIndex || 0,
  );
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const navigateVideo = (direction: "left" | "right") => {
    const totalVideos = influencer.videos.length;
    let newIndex = currentVideoIndex;

    if (direction === "left") {
      newIndex =
        currentVideoIndex > 0 ? currentVideoIndex - 1 : totalVideos - 1;
    } else {
      newIndex =
        currentVideoIndex < totalVideos - 1 ? currentVideoIndex + 1 : 0;
    }

    setCurrentVideoIndex(newIndex);
    onVideoChange(influencer.id, newIndex);

    // Pause current video and reset
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      // Add controls before entering fullscreen
      videoRef.current.controls = true;
      videoRef.current.requestFullscreen();
    }
  };

  // Handle fullscreen exit to remove controls
  React.useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && videoRef.current) {
        // Remove controls when exiting fullscreen
        videoRef.current.controls = false;
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const currentVideo = influencer.videos[currentVideoIndex];

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return "📷";
      case "TikTok":
        return "🎵";
      case "Youtube":
        return "📺";
      case "Facebook":
        return "👥";
      case "Snapchat":
        return "👻";
      default:
        return "📱";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-102">
      {/* Video Container */}
      <div
        className="relative aspect-[4/5] bg-gray-200 cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Video Element */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted={isMuted}
          loop
          playsInline
          poster={currentVideo.thumbnail}
          key={currentVideo.id}
        >
          <source src={currentVideo.videoUrl} type="video/mp4" />
        </video>

        {/* Video Overlay */}
        <div className="absolute inset-0 bg-black/20 transition-opacity duration-300">
          {/* Top Left - Location */}
          {!isHovered && (
            <div className="absolute top-3 left-3 flex items-center bg-black/60   text-white px-2 py-1 rounded-md text-xs font-medium">
              <MapPin className="w-3 h-3 mr-1" />
              <span>{influencer.location}</span>
              <div className="md:hidden block 2xl:block">
                <span className="mx-2 text-white/50">•</span>
                <span className="mr-1.5">🗣️</span>
                <span>{influencer.language}</span>
              </div>
            </div>
          )}
          {/* Top Right - Fullscreen Button */}
          <div
            className="absolute cursor-pointer top-3 right-3"
            onClick={(e) => {
              e.stopPropagation();
              handleFullscreen();
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#fff"
            >
              <path d="M5 5h5V3H3v7h2zm5 14H5v-5H3v7h7zm11-5h-2v5h-5v2h7zm-2-4h2V3h-7v2h5z"></path>
            </svg>
          </div>
          {/* Center - Play/Pause Button */}
          {!isHovered && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="bg-white/90  text-gray-800 p-4 rounded-full hover:bg-white transition-colors shadow-lg">
                <Play className="w-6 h-6 ml-1" />
              </button>
            </div>
          )}
          {/* Left Navigation Arrow */}
          {influencer.videos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateVideo("left");
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/60 text-white p-1.5 rounded-full hover:bg-black/80 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* Right Navigation Arrow */}
          {influencer.videos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateVideo("right");
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/60   text-white p-1.5 rounded-full hover:bg-black/80 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Elegant Influencer Details Overlay */}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-transparent to-transparent ${!isHovered ? "backdrop-blur-sm" : ""}`}
        >
          <div className="px-4 pb-4 pt-6">
            {/* Username and Profile */}
            <Link
              to={`/profile/${influencer.username}`}
              className="flex items-center w-fit mb-4 group cursor-pointer transition-transform hover:scale-105"
            >
              <img
                src={influencer.profileImage}
                alt={influencer.name}
                loading="lazy"
                className="w-14 h-14 rounded-full mr-3 object-cover ring-2 ring-white/30 group-hover:ring-pink-500 transition-all"
              />
              <div>
                <span className="text-lg font-semibold text-white group-hover:text-pink-400 transition-colors block">
                  {influencer.name}
                </span>
                <p className="text-sm text-white/80 md:hidden block 2xl:block group-hover:text-pink-300 transition-colors">
                  @{influencer.username}
                </p>
              </div>
            </Link>

            {!isHovered && (
              <div className="mb-4 space-y-2">
                <div className="flex items-center text-xs text-white/90 font-medium">
                  <span>{influencer.demographics.gender}</span>
                  <span className="mx-2 text-white/50">•</span>
                  <Tag className="w-3.5 h-3.5 mr-1.5 text-white/80" />
                  <span>{influencer.niche}</span>
                </div>
              </div>
            )}
            {!isHovered && (
              <div className="md:hidden block 2xl:block ">
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-xs text-white/90 font-medium bg-white/10 px-2.5 py-1.5 rounded-lg  ">
                      <BarChart3 className="w-3.5 h-3.5 mr-1.5 text-pink-400" />
                      <span>{influencer.platformMetrics.engagementRate}%</span>
                    </div>

                    <div className="flex items-center text-xs text-white/90 font-medium bg-white/10 px-2.5 py-1.5 rounded-lg  ">
                      <Users className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
                      <span>
                        {formatFollowers(influencer.platformMetrics.followers)}
                        <span className="mx-1 text-white/50">•</span>
                        {influencer.socialMediaPlatforms[1]}
                        <span className="mx-1 text-white/50">•</span>
                        {influencer.socialMediaPlatforms[0]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-sm text-white font-semibold bg-gradient-to-r from-pink-500/20 to-orange-500/20 px-3 py-1.5 rounded-lg   border border-white/10">
                      <DollarSign className="w-4 h-4 mr-1.5 text-green-400" />
                      <span>${influencer.priceRange}</span>
                    </div>
                    <div className="flex items-center text-xs text-white/90 font-medium bg-white/10 px-2.5 py-1.5 rounded-lg  ">
                      <Star className="w-3.5 h-3.5 mr-1.5 text-yellow-400 fill-current" />
                      <span className="font-semibold">{influencer.rating}</span>
                    </div>
                  </div>
                  <div className="text-xs text-white/70 font-medium bg-white/10 px-2.5 py-1.5 rounded-lg  ">
                    {influencer.contentType}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerVideoCard;
