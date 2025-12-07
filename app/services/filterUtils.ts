export interface FilterState {
  location: string;
  nationality: string;
  ageRange: [number, number];
  gender: string;
  languages: string[];
  followersRange: [number, number];
  engagementRate: [number, number];
  platforms: string[];
  contentTypes: string[];
  priceRange: [number, number];
  niche: string;
}

export interface Influencer {
  id: number;
  name: string;
  username: string;
  profileImage: string;
  videos: any[];
  currentVideoIndex: number;
  location: string;
  nationality: string;
  demographics: {
    age: number;
    gender: string;
  };
  language: string;
  platformMetrics: {
    followers: number;
    engagementRate: number;
  };
  socialMediaPlatforms: string[];
  contentType: string;
  priceRange: number;
  niche: string;
  rating: number;
  likes: number;
  comments: number;
}

export const applyFilters = (influencers: Influencer[], filters: FilterState): Influencer[] => {
  return influencers.filter(influencer => {
    // Location filter
    if (filters.location && influencer.location !== filters.location) {
      return false;
    }

    // Nationality filter
    if (filters.nationality && influencer.nationality !== filters.nationality) {
      return false;
    }

    // Age range filter
    if (influencer.demographics.age < filters.ageRange[0] || influencer.demographics.age > filters.ageRange[1]) {
      return false;
    }

    // Gender filter
    if (filters.gender && influencer.demographics.gender !== filters.gender) {
      return false;
    }

    // Languages filter
    if (filters.languages.length > 0 && !filters.languages.includes(influencer.language)) {
      return false;
    }

    // Followers range filter
    if (influencer.platformMetrics.followers < filters.followersRange[0] || 
        influencer.platformMetrics.followers > filters.followersRange[1]) {
      return false;
    }

    // Engagement rate filter
    if (influencer.platformMetrics.engagementRate < filters.engagementRate[0] || 
        influencer.platformMetrics.engagementRate > filters.engagementRate[1]) {
      return false;
    }

    // Platforms filter
    if (filters.platforms.length > 0) {
      const hasMatchingPlatform = influencer.socialMediaPlatforms.some(platform => 
        filters.platforms.includes(platform)
      );
      if (!hasMatchingPlatform) {
        return false;
      }
    }

    // Content types filter
    if (filters.contentTypes.length > 0 && !filters.contentTypes.includes(influencer.contentType)) {
      return false;
    }

    // Price range filter
    if (influencer.priceRange < filters.priceRange[0] || influencer.priceRange > filters.priceRange[1]) {
      return false;
    }

    // Niche filter
    if (filters.niche && influencer.niche !== filters.niche) {
      return false;
    }

    return true;
  });
};

export const hasActiveFilters = (filters: FilterState): boolean => {
  return !!(
    filters.location ||
    filters.nationality ||
    filters.gender ||
    filters.languages.length > 0 ||
    filters.platforms.length > 0 ||
    filters.contentTypes.length > 0 ||
    filters.niche ||
    filters.ageRange[0] !== 18 || filters.ageRange[1] !== 35 ||
    filters.followersRange[0] !== 10000 || filters.followersRange[1] !== 1000000 ||
    filters.engagementRate[0] !== 2 || filters.engagementRate[1] !== 8 ||
    filters.priceRange[0] !== 100 || filters.priceRange[1] !== 1000000
  );
};