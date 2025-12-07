import { Search, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import influencerData from "../../data/influencerVideos.json";

interface Influencer {
  id: number;
  name: string;
  username: string;
  niche: string;
  profileImage: string;
  location: string;
  platformMetrics: {
    followers: number;
    engagementRate: number;
  };
}

interface MarketplaceHeroSectionProps {
  onNicheSelect?: (niche: string) => void;
}

const MarketplaceHeroSection = ({
  onNicheSelect,
}: MarketplaceHeroSectionProps = {}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Influencer[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);

  // Combine all influencers from both arrays
  const allInfluencers: Influencer[] = [
    ...influencerData.influencers,
    ...influencerData.additionalInfluencers,
  ];

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter influencers and niches based on search query
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedIndex(-1);

    if (query.trim().length === 0) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const searchLower = query.toLowerCase();

    // Filter influencers
    const filtered = allInfluencers.filter((influencer) => {
      return (
        influencer.name.toLowerCase().includes(searchLower) ||
        influencer.username.toLowerCase().includes(searchLower) ||
        influencer.niche.toLowerCase().includes(searchLower)
      );
    });

    setSuggestions(filtered.slice(0, 8)); // Limit to 8 suggestions

    // Check for matching niches
    const uniqueNiches = new Set<string>();
    allInfluencers.forEach((influencer) => {
      if (influencer.niche.toLowerCase().includes(searchLower)) {
        uniqueNiches.add(influencer.niche);
      }
    });

    // Show dropdown if there are any results (influencers or niches)
    const hasResults = filtered.length > 0 || uniqueNiches.size > 0;
    setShowDropdown(hasResults);
  };

  // Get unique matching niches
  const getMatchingNiches = () => {
    if (!searchQuery.trim()) return [];

    const searchLower = searchQuery.toLowerCase();
    const uniqueNiches = new Set<string>();

    allInfluencers.forEach((influencer) => {
      if (influencer.niche.toLowerCase().includes(searchLower)) {
        uniqueNiches.add(influencer.niche);
      }
    });

    return Array.from(uniqueNiches);
  };

  const matchingNiches = getMatchingNiches();

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSelectInfluencer(suggestions[selectedIndex]);
      }
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  // Handle selecting an influencer from dropdown (navigate to profile)
  const handleSelectInfluencer = (influencer: Influencer) => {
    setSearchQuery(influencer.name);
    setShowDropdown(false);
    // Navigate to influencer profile page by username
    navigate(`/profile/${influencer.username}`);
  };

  // Handle selecting a niche (filter by niche)
  const handleSelectNiche = (niche: string, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent triggering the influencer selection
    setShowDropdown(false);
    setSearchQuery("");

    // Call the callback if provided
    if (onNicheSelect) {
      onNicheSelect(niche);
    }

    // Also update URL search params for direct linking
    setSearchParams({ niche });
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchQuery("");
    setSuggestions([]);
    setShowDropdown(false);
  };

  // Highlight matching text
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;

    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return (
      <span>
        {parts.map((part, index) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <span key={index} className="font-semibold text-pink-600">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </span>
    );
  };

  return (
    <section
      className="text-white py-20"
      style={{
        background:
          "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
      }}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Influencer Marketplace
          </h1>

          {/* Subtitle */}
          <p className="text-2xl mb-4 tracking-wide font-semibold opacity-90 max-w-4xl mx-auto">
            Discover and connect with top influencers across all niches
          </p>

          {/* Search Bar with Dropdown */}
          <div className="max-w-5xl mx-auto" ref={searchRef}>
            <div className="relative">
              <div className="flex items-center bg-white rounded-3xl px-6 py-5 shadow-lg">
                <Search className="w-6 h-6 text-gray-400 mr-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => {
                    if (suggestions.length > 0) setShowDropdown(true);
                  }}
                  placeholder="Search Name, Keyword, Username"
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-lg"
                />
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="ml-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                )}
              </div>

              {/* Dropdown Menu */}
              {showDropdown &&
                (matchingNiches.length > 0 || suggestions.length > 0) && (
                  <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden">
                    <div className="max-h-96 overflow-y-auto">
                      {/* Niches Section */}
                      {matchingNiches.length > 0 && (
                        <div className="border-b border-gray-100">
                          <div className="px-6 py-3 bg-gray-50">
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                              Niches
                            </h3>
                          </div>
                          {matchingNiches.map((niche) => (
                            <div
                              key={niche}
                              onClick={(e) => {
                                e.preventDefault();
                                handleSelectNiche(niche, e);
                              }}
                              className="flex items-center px-6 py-3 cursor-pointer transition-colors hover:bg-pink-50"
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center text-white font-semibold">
                                  {niche.charAt(0)}
                                </div>
                                <div>
                                  <div className="text-gray-900 font-semibold">
                                    {highlightMatch(niche, searchQuery)}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    Search by niche
                                  </div>
                                </div>
                              </div>
                              <div className="text-xs text-gray-400">
                                Click to filter →
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Influencers Section */}
                      {suggestions.length > 0 && (
                        <div>
                          {matchingNiches.length > 0 && (
                            <div className="px-6 py-3 bg-gray-50">
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Influencers
                              </h3>
                            </div>
                          )}
                          {suggestions.map((influencer, index) => (
                            <div
                              key={influencer.id}
                              onClick={() => handleSelectInfluencer(influencer)}
                              className={`flex items-center px-6 py-4 cursor-pointer transition-colors ${
                                index === selectedIndex
                                  ? "bg-pink-50"
                                  : "hover:bg-gray-50"
                              }`}
                            >
                              <img
                                src={influencer.profileImage}
                                alt={influencer.name}
                                className="w-12 h-12 rounded-full object-cover mr-4"
                              />
                              <div className="flex-1 text-left">
                                <div className="text-gray-900 font-semibold">
                                  {highlightMatch(influencer.name, searchQuery)}
                                </div>
                                <div className="text-sm text-gray-500">
                                  @
                                  {highlightMatch(
                                    influencer.username,
                                    searchQuery,
                                  )}
                                </div>
                              </div>
                              <div className="flex flex-col items-end">
                                <span className="inline-block px-3 py-1 text-xs font-medium bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-full">
                                  {highlightMatch(
                                    influencer.niche,
                                    searchQuery,
                                  )}
                                </span>
                                <span className="text-xs text-gray-500 mt-1">
                                  {influencer.platformMetrics.followers.toLocaleString()}{" "}
                                  followers
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {/* No Results Message */}
              {showDropdown &&
                suggestions.length === 0 &&
                matchingNiches.length === 0 &&
                searchQuery.trim().length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl p-6">
                    <p className="text-gray-500 text-center">
                      No results found matching &quot;{searchQuery}&quot;
                    </p>
                    <p className="text-gray-400 text-center text-sm mt-2">
                      Try searching by influencer name, username, or niche
                    </p>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketplaceHeroSection;
