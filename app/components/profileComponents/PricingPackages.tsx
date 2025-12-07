import React from "react";
import { ChevronLeft } from "lucide-react";

interface PricingPackagesProps {
  influencer: {
    socialMediaPlatforms: string[];
    platformMetrics: {
      followers: number;
      engagementRate: number;
    };
  };
  pricingTab: "packages" | "calculator";
  setPricingTab: (tab: "packages" | "calculator") => void;
  selectedPackage: string;
  setSelectedPackage: (pkg: string) => void;
  calculatorPlatform: string;
  setCalculatorPlatform: (platform: string) => void;
  calculatorContentType: string;
  setCalculatorContentType: (type: string) => void;
  calculatorQuantity: string;
  setCalculatorQuantity: (qty: string) => void;
  calculatorDuration: string;
  setCalculatorDuration: (duration: string) => void;
  calculatedPrice: number;
  platformMetrics: Record<
    string,
    { followers: number; engagementRate: number }
  >;
  formatNumber: (num: number) => string;
}

export default function PricingPackages({
  influencer,
  pricingTab,
  setPricingTab,
  selectedPackage,
  setSelectedPackage,
  calculatorPlatform,
  setCalculatorPlatform,
  calculatorContentType,
  setCalculatorContentType,
  calculatorQuantity,
  setCalculatorQuantity,
  calculatorDuration,
  setCalculatorDuration,
  calculatedPrice,
  platformMetrics,
  formatNumber,
}: PricingPackagesProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8">
        {/* Section Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setPricingTab("packages")}
            className={`px-6 py-3 font-semibold text-lg transition-all relative ${
              pricingTab === "packages"
                ? "text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Default Packages
            {pricingTab === "packages" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-orange-500"></div>
            )}
          </button>
          <button
            onClick={() => setPricingTab("calculator")}
            className={`px-6 py-3 font-semibold text-lg transition-all relative ${
              pricingTab === "calculator"
                ? "text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Pricing Calculator
            {pricingTab === "calculator" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-orange-500"></div>
            )}
          </button>
        </div>

        {/* Default Packages Tab */}
        {pricingTab === "packages" && (
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Pricing & Packages
            </h2>

            <div className="space-y-4">
              {/* Instagram Story Package */}
              <div
                onClick={() => setSelectedPackage("story")}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedPackage === "story"
                    ? "border-pink-500 bg-pink-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Instagram Story
                  </h3>
                  <p className="text-sm text-gray-600">24h visibility</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">20$</div>
              </div>

              {/* Instagram Post Package - Most Purchased */}
              <div className="relative">
                <div className="absolute -top-3 left-4 bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold z-10">
                  Most Purchased
                </div>
                <div
                  onClick={() => setSelectedPackage("post")}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedPackage === "post"
                      ? "border-gradient bg-gradient-to-r from-pink-50 to-orange-50 border-2"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                  style={
                    selectedPackage === "post"
                      ? {
                          borderImage:
                            "linear-gradient(to right, rgb(236, 72, 153), rgb(251, 146, 60)) 1",
                        }
                      : {}
                  }
                >
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Instagram Post
                    </h3>
                    <p className="text-sm text-gray-600">Permanent post</p>
                  </div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 text-transparent bg-clip-text">
                    25$
                  </div>
                </div>
              </div>

              {/* Instagram Reel Package */}
              <div
                onClick={() => setSelectedPackage("reel")}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedPackage === "reel"
                    ? "border-pink-500 bg-pink-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Instagram Reel
                  </h3>
                  <p className="text-sm text-gray-600">Permanent Reel</p>
                </div>
                <div className="text-2xl font-bold text-gray-900">35$</div>
              </div>
            </div>

            {/* Buy Now Button */}
            <button className="w-full mt-8 bg-gradient-to-r from-pink-500 to-orange-500 text-white py-4 rounded-xl text-lg font-semibold hover:shadow-xl transition-all">
              Buy Now
            </button>

            {/* Custom Offer Link */}
            <p className="text-center mt-4 text-gray-600">
              can't find what you need?{" "}
              <button className="underline text-gray-900 font-medium">
                Send a Custom Offer
              </button>
            </p>
          </div>
        )}

        {/* Pricing Calculator Tab */}
        {pricingTab === "calculator" && (
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Pricing Calculator
            </h2>
            <p className="text-gray-600 mb-8">
              {calculatorPlatform && platformMetrics[calculatorPlatform] ? (
                <>
                  <span className="font-semibold">
                    {formatNumber(
                      platformMetrics[calculatorPlatform].followers,
                    )}{" "}
                    followers on {calculatorPlatform}
                  </span>
                  <span className="mx-2">•</span>
                  <span className="font-semibold">
                    {platformMetrics[calculatorPlatform].engagementRate}%
                    engagement
                  </span>
                </>
              ) : (
                <>
                  <span className="font-semibold">
                    {formatNumber(influencer.platformMetrics.followers)} total
                    followers
                  </span>
                  <span className="mx-2">•</span>
                  <span className="font-semibold">
                    {influencer.platformMetrics.engagementRate}% avg engagement
                  </span>
                </>
              )}
            </p>

            <div className="space-y-4 mb-8">
              {/* Platform Dropdown */}
              <div className="relative">
                <select
                  value={calculatorPlatform}
                  onChange={(e) => setCalculatorPlatform(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 appearance-none cursor-pointer focus:border-pink-500 focus:outline-none bg-white"
                >
                  <option value="">Platform</option>
                  {influencer.socialMediaPlatforms.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>
                <ChevronLeft className="absolute right-6 top-1/2 -translate-y-1/2 rotate-[-90deg] w-5 h-5 text-gray-400 pointer-events-none" />
              </div>

              {/* Content Type Dropdown */}
              <div className="relative">
                <select
                  value={calculatorContentType}
                  onChange={(e) => setCalculatorContentType(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 appearance-none cursor-pointer focus:border-pink-500 focus:outline-none bg-white"
                >
                  <option value="">Content type</option>
                  <option value="story">Story</option>
                  <option value="post">Post</option>
                  <option value="reel">Reel</option>
                  <option value="video">Video</option>
                </select>
                <ChevronLeft className="absolute right-6 top-1/2 -translate-y-1/2 rotate-[-90deg] w-5 h-5 text-gray-400 pointer-events-none" />
              </div>

              {/* Quantity Dropdown */}
              <div className="relative">
                <select
                  value={calculatorQuantity}
                  onChange={(e) => setCalculatorQuantity(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 appearance-none cursor-pointer focus:border-pink-500 focus:outline-none bg-white"
                >
                  <option value="">Quantity</option>
                  <option value="1">1</option>
                  <option value="3">3</option>
                  <option value="5">5</option>
                  <option value="10">10</option>
                </select>
                <ChevronLeft className="absolute right-6 top-1/2 -translate-y-1/2 rotate-[-90deg] w-5 h-5 text-gray-400 pointer-events-none" />
              </div>

              {/* Duration Dropdown */}
              <div className="relative">
                <select
                  value={calculatorDuration}
                  onChange={(e) => setCalculatorDuration(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 appearance-none cursor-pointer focus:border-pink-500 focus:outline-none bg-white"
                >
                  <option value="">Duration</option>
                  <option value="24h">24 hours</option>
                  <option value="1week">1 week</option>
                  <option value="1month">1 month</option>
                  <option value="permanent">Permanent</option>
                </select>
                <ChevronLeft className="absolute right-6 top-1/2 -translate-y-1/2 rotate-[-90deg] w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Total Price */}
            <div className="text-right mb-6">
              {calculatedPrice > 0 ? (
                <p className="text-xl text-gray-700">
                  Total Price :{" "}
                  <span className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 text-transparent bg-clip-text">
                    {calculatedPrice}$
                  </span>
                </p>
              ) : (
                <p className="text-xl text-gray-500 italic">
                  Select all options to see pricing
                </p>
              )}
            </div>

            {/* Buy Now Button */}
            <button
              disabled={calculatedPrice === 0}
              className={`w-full py-4 rounded-xl text-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                calculatedPrice > 0
                  ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:shadow-xl cursor-pointer"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Buy Now → Send Contract
            </button>

            {/* Custom Offer Link */}
            <p className="text-center mt-4 text-gray-600">
              can't find what you need?{" "}
              <button className="underline text-gray-900 font-medium">
                Send a Custom Offer
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
