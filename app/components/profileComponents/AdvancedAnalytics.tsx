import React from "react";
import { Instagram, Facebook, Music } from "lucide-react";

interface AdvancedAnalyticsProps {
  influencer: any;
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
  };
  platformMetrics: Record<
    string,
    { followers: number; engagementRate: number }
  >;
  formatNumber: (num: number) => string;
}

export default function AdvancedAnalytics({
  influencer,
  activeTab,
  setActiveTab,
  metrics,
  platformMetrics,
  formatNumber,
}: AdvancedAnalyticsProps) {
  // Generate dynamic chart data based on selected platform
  const getChartDataForPlatform = (platform: string) => {
    const platformData = platformMetrics[platform] || {
      followers: influencer.platformMetrics.followers * 0.3,
      engagementRate: influencer.platformMetrics.engagementRate,
    };

    // Calculate reach, impressions, and engagement based on platform
    const reach = Math.floor(
      platformData.followers * (platform === "TikTok" ? 0.9 : 0.7),
    );
    const impressions = Math.floor(
      platformData.followers * (platform === "TikTok" ? 2.5 : 2.0),
    );
    const engagement = Math.floor(
      platformData.followers * (platformData.engagementRate / 100) * 0.8,
    );

    return { reach, impressions, engagement };
  };

  // Generate content performance based on platform
  const getContentPerformanceForPlatform = (platform: string) => {
    const basePerformance = {
      Instagram: {
        "Photo Posts": 75,
        "Carousel Posts": 68,
        Reels: 85,
        Stories: 62,
      },
      Facebook: {
        "Photo Posts": 65,
        "Video Posts": 78,
        "Live Videos": 82,
        "Link Posts": 55,
      },
      TikTok: {
        "Short Videos": 92,
        Duets: 78,
        "Trending Sounds": 88,
        "Original Content": 75,
      },
      Youtube: {
        "Long Videos": 72,
        Shorts: 85,
        "Live Streams": 68,
        Tutorials: 80,
      },
      Snapchat: {
        Snaps: 70,
        Stories: 65,
        Spotlight: 82,
        "AR Lenses": 75,
      },
    };

    return (
      basePerformance[platform as keyof typeof basePerformance] ||
      basePerformance.Instagram
    );
  };

  const currentPlatform = activeTab === "All" ? "Instagram" : activeTab;
  const chartData = getChartDataForPlatform(currentPlatform);
  const contentPerformance = getContentPerformanceForPlatform(currentPlatform);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - Platform Metrics */}
        <div
          className="rounded-2xl p-4 md:p-8 text-white"
          style={{
            background:
              "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
          }}
        >
          {/* Platform Tabs */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {influencer.socialMediaPlatforms.includes("Instagram") && (
              <button
                onClick={() => setActiveTab("Instagram")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all flex items-center gap-2 ${
                  activeTab === "Instagram"
                    ? "bg-white text-pink-600 shadow-lg"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </button>
            )}
            {influencer.socialMediaPlatforms.includes("Facebook") && (
              <button
                onClick={() => setActiveTab("Facebook")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all flex items-center gap-2 ${
                  activeTab === "Facebook"
                    ? "bg-white text-pink-600 shadow-lg"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </button>
            )}
            {influencer.socialMediaPlatforms.includes("TikTok") && (
              <button
                onClick={() => setActiveTab("TikTok")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all flex items-center gap-2 ${
                  activeTab === "TikTok"
                    ? "bg-white text-pink-600 shadow-lg"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <Music className="w-4 h-4" />
                TIKTOK
              </button>
            )}
            {influencer.socialMediaPlatforms.includes("Youtube") && (
              <button
                onClick={() => setActiveTab("Youtube")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all flex items-center gap-2 ${
                  activeTab === "Youtube"
                    ? "bg-white text-pink-600 shadow-lg"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Youtube
              </button>
            )}
          </div>

          {/* Platform Name Header */}
          <h2 className="text-4xl font-bold mb-8">{currentPlatform}</h2>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="text-white/80 text-sm mb-2">Reach</div>
              <div className="text-3xl font-bold">
                {formatNumber(chartData.reach)}
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="text-white/80 text-sm mb-2">Impressions</div>
              <div className="text-3xl font-bold">
                {formatNumber(chartData.impressions)}
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <div className="text-white/80 text-sm mb-2">Engagement</div>
              <div className="text-3xl font-bold">
                {formatNumber(chartData.engagement)}
              </div>
            </div>
          </div>

          {/* Progress Bars with Percentages */}
          <div className="space-y-6 mb-8">
            {Object.entries(contentPerformance).map(([label, percentage]) => (
              <div key={label}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-white/90">{label}</span>
                  <span className="text-sm font-semibold">{percentage}%</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end justify-around gap-2">
              {Object.values(contentPerformance).map((percentage, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="text-xs text-white/80 mb-2">
                    {percentage}%
                  </div>
                  <div
                    className="w-full bg-white rounded-t-lg transition-all duration-500"
                    style={{ height: `${percentage}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Platform Comparison Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Analytic Comparison between platforms
          </h2>

          {/* Metric Selector */}
          <div className="mb-6">
            <select className="px-4 py-2 border-2 border-gray-200 rounded-lg text-gray-700 focus:border-pink-500 focus:outline-none">
              <option>Followers</option>
              <option>Engagement</option>
              <option>Reach</option>
              <option>Impressions</option>
            </select>
          </div>

          {/* Line Chart */}
          <div className="relative h-96">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-sm text-gray-500">
              <span>50K</span>
              <span>40K</span>
              <span>30K</span>
              <span>20K</span>
              <span>10K</span>
              <span>0</span>
            </div>

            {/* Chart area */}
            <div className="ml-12 mr-4 h-full relative">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="border-t border-gray-100" />
                ))}
              </div>

              {/* SVG for lines */}
              <svg
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
              >
                {influencer.socialMediaPlatforms.includes("TikTok") && (
                  <polyline
                    fill="none"
                    stroke="#6B7280"
                    strokeWidth="3"
                    points="0,80 16.6,78 33.2,76 49.8,75 66.4,74 83,73 100,85"
                  />
                )}

                {influencer.socialMediaPlatforms.includes("Facebook") && (
                  <polyline
                    fill="none"
                    stroke="#FB923C"
                    strokeWidth="3"
                    points="0,70 16.6,65 33.2,45 49.8,55 66.4,52 83,48 100,52"
                  />
                )}

                {influencer.socialMediaPlatforms.includes("Instagram") && (
                  <polyline
                    fill="none"
                    stroke="#EC4899"
                    strokeWidth="3"
                    points="0,60 16.6,55 33.2,50 49.8,45 66.4,35 83,25 100,15"
                  />
                )}

                {/* Data points */}
                {influencer.socialMediaPlatforms.includes("Instagram") && (
                  <circle
                    cx="100%"
                    cy="15%"
                    r="4"
                    fill="#EC4899"
                    stroke="white"
                    strokeWidth="2"
                  />
                )}

                {influencer.socialMediaPlatforms.includes("Facebook") && (
                  <circle
                    cx="100%"
                    cy="52%"
                    r="4"
                    fill="#FB923C"
                    stroke="white"
                    strokeWidth="2"
                  />
                )}

                {influencer.socialMediaPlatforms.includes("TikTok") && (
                  <circle
                    cx="100%"
                    cy="85%"
                    r="4"
                    fill="#6B7280"
                    stroke="white"
                    strokeWidth="2"
                  />
                )}
              </svg>

              {/* Value labels */}
              {influencer.socialMediaPlatforms.includes("Instagram") && (
                <div className="absolute right-0 top-[15%] transform -translate-y-1/2">
                  <div className="bg-white px-2 py-1 rounded shadow-sm border border-pink-200">
                    <span className="text-pink-600 font-bold text-sm">
                      {formatNumber(
                        Math.floor(
                          platformMetrics["Instagram"]?.followers ||
                            influencer.platformMetrics.followers * 0.4,
                        ),
                      )}{" "}
                      <span className="text-gray-600">Followers</span>
                    </span>
                  </div>
                </div>
              )}

              {influencer.socialMediaPlatforms.includes("Facebook") && (
                <div className="absolute right-0 top-[52%] transform -translate-y-1/2">
                  <div className="bg-white px-2 py-1 rounded shadow-sm border border-orange-200">
                    <span className="text-orange-600 font-bold text-sm">
                      {formatNumber(
                        Math.floor(
                          platformMetrics["Facebook"]?.followers ||
                            influencer.platformMetrics.followers * 0.3,
                        ),
                      )}{" "}
                      <span className="text-gray-600">Followers</span>
                    </span>
                  </div>
                </div>
              )}

              {influencer.socialMediaPlatforms.includes("TikTok") && (
                <div className="absolute right-0 top-[85%] transform -translate-y-1/2">
                  <div className="bg-white px-2 py-1 rounded shadow-sm border border-gray-200">
                    <span className="text-gray-600 font-bold text-sm">
                      {formatNumber(
                        Math.floor(
                          platformMetrics["TikTok"]?.followers ||
                            influencer.platformMetrics.followers * 0.35,
                        ),
                      )}{" "}
                      <span className="text-gray-600">Followers</span>
                    </span>
                  </div>
                </div>
              )}

              {/* X-axis labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between text-sm text-gray-500">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
            {influencer.socialMediaPlatforms.includes("TikTok") && (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-600" />
                <span className="text-sm text-gray-600">TIK TOK</span>
              </div>
            )}
            {influencer.socialMediaPlatforms.includes("Facebook") && (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-sm text-gray-600">Facebook</span>
              </div>
            )}
            {influencer.socialMediaPlatforms.includes("Instagram") && (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pink-500" />
                <span className="text-sm text-gray-600">Instagram</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
