import React, { useState, useMemo } from "react";
import influencerData from "../../data/influencerVideos.json";
import type { FilterState, Influencer } from "../../services/filterUtils";
import { applyFilters, hasActiveFilters } from "../../services/filterUtils";
import InfluencerVideoCard from "./InfluencerVideoCard";

const InfluencerVideoGrid = ({ filters }: { filters: FilterState }) => {
  const [allInfluencers, setAllInfluencers] = useState<Influencer[]>(
    influencerData.influencers,
  );
  const [displayedCount, setDisplayedCount] = useState(12); // Show first 12 initially
  const [isLoading, setIsLoading] = useState(false);

  // Apply filters to get filtered influencers
  const filteredInfluencers = useMemo(() => {
    if (!hasActiveFilters(filters)) {
      return allInfluencers;
    }
    return applyFilters(allInfluencers, filters);
  }, [allInfluencers, filters]);

  // Show only the first displayedCount filtered influencers
  const displayedInfluencers = useMemo(() => {
    return filteredInfluencers.slice(0, displayedCount);
  }, [filteredInfluencers, displayedCount]);

  const handleVideoChange = (influencerId: number, videoIndex: number) => {
    setAllInfluencers((prev) =>
      prev.map((influencer) =>
        influencer.id === influencerId
          ? { ...influencer, currentVideoIndex: videoIndex }
          : influencer,
      ),
    );
  };

  const loadMoreVideos = () => {
    setIsLoading(true);

    // Simulate loading delay
    setTimeout(() => {
      const additionalInfluencers = influencerData.additionalInfluencers || [];
      const nextBatch = additionalInfluencers.slice(0, 4); // Load 4 more at a time

      setAllInfluencers((prev) => [...prev, ...nextBatch]);
      setDisplayedCount((prev) => prev + nextBatch.length);
      setIsLoading(false);
    }, 1000);
  };

  const hasMoreVideos = () => {
    const additionalInfluencers = influencerData.additionalInfluencers || [];
    const totalAvailable =
      influencerData.influencers.length + additionalInfluencers.length;
    return (
      displayedCount < filteredInfluencers.length ||
      displayedCount < totalAvailable
    );
  };

  return (
    <div className="p-6">
      {/* Grid Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          UGC Marketplace
        </h2>
        <p className="text-gray-600">
          {hasActiveFilters(filters)
            ? `Showing ${filteredInfluencers.length} filtered influencers`
            : "Discover top influencers and their content"}
        </p>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedInfluencers.map((influencer) => (
          <InfluencerVideoCard
            key={influencer.id}
            influencer={influencer}
            onVideoChange={handleVideoChange}
          />
        ))}
      </div>

      {/* No Results Message */}
      {hasActiveFilters(filters) && filteredInfluencers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">
            No influencers match your filters
          </div>
          <p className="text-gray-400">
            Try adjusting your filter criteria to see more results
          </p>
        </div>
      )}

      {/* Load More Button */}
      {!hasActiveFilters(filters) && (
        <div className="mt-8 text-center">
          {hasMoreVideos() ? (
            <button
              onClick={loadMoreVideos}
              disabled={isLoading}
              className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Loading...
                </div>
              ) : (
                "Load More Videos"
              )}
            </button>
          ) : (
            <p className="text-gray-500 text-sm">No more videos to load</p>
          )}
        </div>
      )}
    </div>
  );
};

export default InfluencerVideoGrid;
