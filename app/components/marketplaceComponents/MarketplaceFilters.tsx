import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ChevronDown, RotateCcw, Filter, Menu, X } from "lucide-react";
import InfluencerVideoGrid from "./InfluencerVideoGrid";
import Checkbox from "../separateComponents/Checkbox";
import type { FilterState } from "../../services/filterUtils";

const MarketplaceFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLocationOpen, setIsLocationOpen] = useState(true);
  const [isNationalityOpen, setIsNationalityOpen] = useState(true);
  const [isDemographicsOpen, setIsDemographicsOpen] = useState(true);
  const [isLanguageOpen, setIsLanguageOpen] = useState(true);
  const [isPlatformMetricsOpen, setIsPlatformMetricsOpen] = useState(true);
  const [isSocialMediaOpen, setIsSocialMediaOpen] = useState(true);
  const [isContentTypeOpen, setIsContentTypeOpen] = useState(true);
  const [isPriceRangeOpen, setIsPriceRangeOpen] = useState(true);
  const [isNicheOpen, setIsNicheOpen] = useState(true);

  const [ageRange, setAgeRange] = useState<[number, number]>([18, 35]);
  const [followersRange, setFollowersRange] = useState<[number, number]>([
    10000, 1000000,
  ]);
  const [engagementRate, setEngagementRate] = useState<[number, number]>([
    2, 8,
  ]);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    100, 1000000,
  ]);

  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>(
    [],
  );
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedNationality, setSelectedNationality] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedNiche, setSelectedNiche] = useState("");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Listen for URL search params changes and apply niche filter
  useEffect(() => {
    const nicheFromUrl = searchParams.get("niche");
    if (nicheFromUrl && nicheFromUrl !== selectedNiche) {
      setSelectedNiche(nicheFromUrl);
      // Auto-apply filters when niche is set from URL
      setTimeout(() => {
        applyFiltersWithNiche(nicheFromUrl);
      }, 100);
    }
  }, [searchParams]);

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(language)
        ? prev.filter((l) => l !== language)
        : [...prev, language],
    );
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform],
    );
  };

  const toggleContentType = (type: string) => {
    setSelectedContentTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const [appliedFilters, setAppliedFilters] = useState<FilterState>({
    location: "",
    nationality: "",
    ageRange: [18, 35],
    gender: "",
    languages: [],
    followersRange: [10000, 1000000],
    engagementRate: [2, 8],
    platforms: [],
    contentTypes: [],
    priceRange: [100, 1000000],
    niche: "",
  });

  const applyFilters = () => {
    const filters: FilterState = {
      location: selectedLocation,
      nationality: selectedNationality,
      ageRange: ageRange,
      gender: selectedGender,
      languages: selectedLanguages,
      followersRange: followersRange,
      engagementRate: engagementRate,
      platforms: selectedPlatforms,
      contentTypes: selectedContentTypes,
      priceRange: priceRange,
      niche: selectedNiche,
    };

    setAppliedFilters(filters);
    setIsMobileFiltersOpen(false);
  };

  const applyFiltersWithNiche = (niche: string) => {
    const filters: FilterState = {
      location: selectedLocation,
      nationality: selectedNationality,
      ageRange: ageRange,
      gender: selectedGender,
      languages: selectedLanguages,
      followersRange: followersRange,
      engagementRate: engagementRate,
      platforms: selectedPlatforms,
      contentTypes: selectedContentTypes,
      priceRange: priceRange,
      niche: niche,
    };

    setAppliedFilters(filters);
    setIsMobileFiltersOpen(false);
  };

  const resetFilters = () => {
    setAgeRange([18, 35]);
    setFollowersRange([10000, 1000000]);
    setEngagementRate([2, 8]);
    setPriceRange([100, 1000000]);
    setSelectedLanguages([]);
    setSelectedPlatforms([]);
    setSelectedContentTypes([]);
    setSelectedLocation("");
    setSelectedNationality("");
    setSelectedGender("");
    setSelectedNiche("");

    // Clear URL params
    setSearchParams({});

    // Reset applied filters
    setAppliedFilters({
      location: "",
      nationality: "",
      ageRange: [18, 35],
      gender: "",
      languages: [],
      followersRange: [10000, 1000000],
      engagementRate: [2, 8],
      platforms: [],
      contentTypes: [],
      priceRange: [100, 1000000],
      niche: "",
    });
    setIsMobileFiltersOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <div className="flex items-center justify-between bg-white px-4 py-3 shadow md:hidden">
        <div className="flex items-center space-x-3">
          <Filter className="h-5 w-5 text-gray-600" />
          <span className="text-base font-semibold text-gray-900">
            Filter Influencers
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileFiltersOpen((prev) => !prev)}
          className="rounded-md border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
          aria-label={isMobileFiltersOpen ? "Hide filters" : "Show filters"}
        >
          {isMobileFiltersOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Left Sidebar - Filter Section */}
      <aside
        className={`w-full rounded-lg bg-white p-6 shadow-lg overflow-y-auto md:w-80 ${
          isMobileFiltersOpen ? "block" : "hidden"
        } md:block`}
      >
        {/* Header with Filter Icon */}
        <div className="flex items-center mb-6">
          <Filter className="w-5 h-5 text-gray-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-900">
            Filter Influencers
          </h2>
        </div>

        {/* Location */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left "
            onClick={() => setIsLocationOpen(!isLocationOpen)}
          >
            <span className="font-bold text-gray-700">Location</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isLocationOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isLocationOpen && (
            <div className="mt-2">
              <div className="relative">
                <select
                  className="w-full p-3 border border-gray-500 rounded-2xl appearance-none bg-white pr-8 text-gray-500"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="">All Locations</option>
                  <option value="Cairo, Egypt">Cairo, Egypt</option>
                  <option value="Dubai, UAE">Dubai, UAE</option>
                  <option value="Riyadh, Saudi Arabia">
                    Riyadh, Saudi Arabia
                  </option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          )}
        </div>

        {/* Nationality */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsNationalityOpen(!isNationalityOpen)}
          >
            <span className="font-bold text-gray-700">Nationality</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isNationalityOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isNationalityOpen && (
            <div className="mt-2">
              <div className="relative">
                <select
                  className="w-full p-3 border border-gray-500 rounded-2xl appearance-none bg-white pr-8 text-gray-500"
                  value={selectedNationality}
                  onChange={(e) => setSelectedNationality(e.target.value)}
                >
                  <option value="">All Nationalities</option>
                  <option value="Egyptian">Egyptian</option>
                  <option value="Emirati">Emirati</option>
                  <option value="Saudi">Saudi</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          )}
        </div>

        {/* Demographics */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsDemographicsOpen(!isDemographicsOpen)}
          >
            <span className="font-bold text-gray-700">Demographics</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isDemographicsOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isDemographicsOpen && (
            <div className="mt-2 space-y-4">
              {/* Age Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age Range
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">6</span>
                  <input
                    type="range"
                    min="6"
                    max="65"
                    value={ageRange[0]}
                    onChange={(e) =>
                      setAgeRange([parseInt(e.target.value), ageRange[1]])
                    }
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #ff6b35 0%, #ff6b35 ${((ageRange[0] - 6) / 59) * 100}%, #e5e7eb ${((ageRange[0] - 6) / 59) * 100}%, #e5e7eb 100%)`,
                    }}
                  />
                  <span className="text-sm text-gray-500">{ageRange[0]}</span>
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-700 my-2">
                  Gender
                </label>
                <div className="relative">
                  <select
                    className="w-full p-3 border border-gray-500 rounded-2xl appearance-none bg-white pr-8 text-gray-500"
                    value={selectedGender}
                    onChange={(e) => setSelectedGender(e.target.value)}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Language */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
          >
            <span className="font-bold text-gray-700">Language</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isLanguageOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isLanguageOpen && (
            <div className="mt-2 space-y-2">
              {["Arabic", "English"].map((language) => (
                <Checkbox
                  key={language}
                  checked={selectedLanguages.includes(language)}
                  onChange={() => toggleLanguage(language)}
                  label={language}
                />
              ))}
            </div>
          )}
        </div>

        {/* Platform Metrics */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsPlatformMetricsOpen(!isPlatformMetricsOpen)}
          >
            <span className="font-bold text-gray-700">Platform Metrics</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isPlatformMetricsOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isPlatformMetricsOpen && (
            <div className="mt-2 space-y-4">
              {/* Followers Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Followers Number
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">10K</span>
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    value={followersRange[0]}
                    onChange={(e) =>
                      setFollowersRange([
                        parseInt(e.target.value),
                        followersRange[1],
                      ])
                    }
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #ff6b35 0%, #ff6b35 ${((followersRange[0] - 10000) / 990000) * 100}%, #e5e7eb ${((followersRange[0] - 10000) / 990000) * 100}%, #e5e7eb 100%)`,
                    }}
                  />
                  <span className="text-sm text-gray-500">
                    {Math.floor(followersRange[0] / 1000)}K
                  </span>
                </div>
              </div>

              {/* Engagement Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Engagement Rate
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">0%</span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={engagementRate[0]}
                    onChange={(e) =>
                      setEngagementRate([
                        parseInt(e.target.value),
                        engagementRate[1],
                      ])
                    }
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #ff6b35 0%, #ff6b35 ${(engagementRate[0] / 10) * 100}%, #e5e7eb ${(engagementRate[0] / 10) * 100}%, #e5e7eb 100%)`,
                    }}
                  />
                  <span className="text-sm text-gray-500">
                    {engagementRate[0]}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Social Media Platforms */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsSocialMediaOpen(!isSocialMediaOpen)}
          >
            <span className="font-bold text-gray-700">
              Social Media platforms
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isSocialMediaOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isSocialMediaOpen && (
            <div className="mt-2 space-y-2">
              {["TikTok", "Instagram", "Youtube", "Facebook"].map(
                (platform) => (
                  <label key={platform} className="flex items-center">
                    <Checkbox
                      key={platform}
                      checked={selectedPlatforms.includes(platform)}
                      onChange={() => togglePlatform(platform)}
                      label={platform}
                    />
                  </label>
                ),
              )}
            </div>
          )}
        </div>

        {/* Content Type */}
        {/* <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsContentTypeOpen(!isContentTypeOpen)}
          >
            <span className="font-bold text-gray-700">Content Type</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isContentTypeOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isContentTypeOpen && (
            <div className="mt-2 space-y-2">
              {[
                "Short Video (Reel, shorts)",
                "Long Video (Youtube)",
                "Static Post",
                "Story",
                "Live Stream",
              ].map((type) => (
                <Checkbox
                  key={type}
                  checked={selectedContentTypes.includes(type)}
                  onChange={() => toggleContentType(type)}
                  label={type}
                />
              ))}
            </div>
          )}
        </div> */}

        {/* Price Range */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsPriceRangeOpen(!isPriceRangeOpen)}
          >
            <span className="font-bold text-gray-700">Price Range</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isPriceRangeOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isPriceRangeOpen && (
            <div className="mt-2">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">1$</span>
                <input
                  type="range"
                  min="1"
                  max="10000"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([parseInt(e.target.value), priceRange[1]])
                  }
                  // orange color doesn't apply to the range
                  // so we need to apply the orange color to the range
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    // background: `linear-gradient(to right, #ff6b35 0%, #ff6b35 ${(engagementRate[0] / 10) * 100}%, #e5e7eb ${(engagementRate[0] / 10) * 100}%, #e5e7eb 100%)`,
                    background: `linear-gradient(to right, #ff6b35 0%, #ff6b35 ${(priceRange[0] / 9999) * 100}%, #e5e7eb ${(priceRange[0] / 9999) * 100}%, #e5e7eb 100%)`,
                  }}
                />
                <span className="text-sm text-gray-500">${priceRange[0]}</span>
              </div>
            </div>
          )}
        </div>

        {/* Niche */}
        <div className="mb-6">
          <button
            className="flex items-center justify-between w-full text-left"
            onClick={() => setIsNicheOpen(!isNicheOpen)}
          >
            <span className="font-bold text-gray-700">Niche</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform ${isNicheOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isNicheOpen && (
            <div className="mt-2">
              <div className="relative">
                <select
                  className="w-full p-3 border border-gray-500 rounded-2xl appearance-none bg-white pr-8 text-gray-500"
                  value={selectedNiche}
                  onChange={(e) => setSelectedNiche(e.target.value)}
                >
                  <option value="">Select niche</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Beauty">Beauty</option>
                  <option value="Fitness">Fitness</option>
                  <option value="Food">Food</option>
                  <option value="Travel">Travel</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Technology">Technology</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
              {selectedNiche && (
                <div className="mt-2 text-xs text-gray-600 bg-pink-50 p-2 rounded-lg">
                  Filtering by:{" "}
                  <span className="font-semibold">{selectedNiche}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={applyFilters}
            className="w-full cursor-pointer bg-gradient-to-r from-pink-500 to-orange-500 text-white py-3 px-4 rounded-lg font-medium hover:shadow-lg transition-all"
          >
            Apply
          </button>
          <button
            onClick={resetFilters}
            className="w-full cursor-pointer bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-all flex items-center justify-center"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </button>
        </div>
      </aside>

      {/* Right Content Area - Influencer Video Grid */}
      <main
        className={`w-full flex-1 ${
          isMobileFiltersOpen ? "hidden md:block" : "block"
        }`}
      >
        <InfluencerVideoGrid filters={appliedFilters} />
      </main>
    </div>
  );
};

export default MarketplaceFilters;
