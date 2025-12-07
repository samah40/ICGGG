// API Base Configuration - DISABLED FOR FRONTEND-ONLY MODE
// const API_BASE_URL = "http://127.0.0.1:8000/api/v1";

// Types for API requests/responses
export interface RegisterUserData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone_number: string;
}

export interface RegisterResponse {
  message: string;
  user: {
    id: number;
    name: string;
    email: string;
    phone_number: string;
    phone_verified_at: string | null;
  };
  otp?: string;
}

export interface VerifyPhoneData {
  phone_number: string;
  verification_code: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    phone_number: string;
  };
}

export interface BrandProfileData {
  user_id: number;
  brand_name: string;
  website_url?: string;
  brand_description: string;
  phone_number: number;
  business_email: string;
  location: string;
  brand_profile_image?: string;
  brand_profile_cover_image?: string;
  brand_reference: {
    niche: string[];
    keywords: string[];
    aim: string[];
    platform: string[];
  };
  brand_social_media: Array<{
    instagram_url?: string | null;
    facebook_url?: string | null;
    youtube_url?: string | null;
    tiktok_url?: string | null;
    twitter_url?: string | null;
    snapchat_url?: string | null;
    linkedin_url?: string | null;
  }>;
}

export interface BrandProfileResponse {
  id: number;
  userId: number;
  brandName: string;
  websiteUrl: string | null;
  brandDescription: string;
  numberOfEmployees?: number | null;
  phoneNumber: number;
  businessEmail: string;
  location: string;
  brandProfileImage: string | null;
  brandProfileCoverImage: string | null;
  brandReference?: {
    niche: string[];
    keywords: string[];
    aim: string[];
    platform: string[];
  };
  brandSocialMedia?: Array<{
    instagramUrl?: string | null;
    facebookUrl?: string | null;
    youtubeUrl?: string | null;
    tiktokUrl?: string | null;
    twitterUrl?: string | null;
    snapchatUrl?: string | null;
    linkedinUrl?: string | null;
  }>;
  user?: {
    id: number;
    name: string;
    email: string;
    phone_number: string;
  };
  campaigns?: any[];
}

export interface ApiError {
  error: string;
  message?: string;
  errors?: Record<string, string[]>;
}

// Influencer Profile Types
export interface InfluencerProfileData {
  name_as_in_id: string;
  name_on_platform: string;
  date_of_birth: string;
  nationality: string;
  id_type: string;
  id_number: string;
  niche: string;
  id_photo_front_url?: string;
  id_photo_back_url?: string;
  influencer_image_url?: string;
  location: string;
  age: string;
  gender: string;
  language: string;
  working_account?: {
    instagram_username?: string;
    instagram_number_of_posts?: number;
    instagram_account_link?: string;
    instagram_followers_number?: number;
    tiktok_username?: string;
    tiktok_number_of_posts?: number;
    tiktok_account_link?: string;
    tiktok_followers_number?: number;
    youtube_channel_name?: string;
    youtube_number_of_videos?: number;
    youtube_channel_link?: string;
    youtube_subscribers_number?: number;
    facebook_page_name?: string;
    facebook_number_of_posts?: number;
    facebook_page_link?: string;
    facebook_followers_number?: number;
  };
}

export interface InfluencerProfileResponse {
  id: number;
  nameAsInId: string;
  nameOnPlatform: string;
  dateOfBirth: string;
  nationality: string;
  idType: string;
  idNumber: string;
  niche: string;
  idPhotoFrontUrl?: string;
  idPhotoBackUrl?: string;
  influencerImageUrl?: string;
  location: string;
  age: string;
  gender: string;
  language: string;
  workingAccount?: {
    id: number;
    instagramUsername?: string;
    instagramNumberOfPosts?: number;
    instagramAccountLink?: string;
    instagramFollowersNumber?: number;
    tiktokUsername?: string;
    tiktokNumberOfPosts?: number;
    tiktokAccountLink?: string;
    tiktokFollowersNumber?: number;
    youtubeChannelName?: string;
    youtubeNumberOfVideos?: number;
    youtubeChannelLink?: string;
    youtubeSubscribersNumber?: number;
    facebookPageName?: string;
    facebookNumberOfPosts?: number;
    facebookPageLink?: string;
    facebookFollowersNumber?: number;
  } | null;
  createdAt: string;
  updatedAt: string;
}

// Helper function to get auth token from localStorage
export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

// Helper function to set auth token in localStorage
export const setAuthToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
};

// Helper function to remove auth token from localStorage
export const removeAuthToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};

// Helper function to get user ID from localStorage
export const getUserId = (): number | null => {
  if (typeof window !== 'undefined') {
    const userId = localStorage.getItem('user_id');
    return userId ? parseInt(userId, 10) : null;
  }
  return null;
};

// Helper function to set user ID in localStorage
export const setUserId = (userId: number): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user_id', userId.toString());
  }
};

// Helper function to set a cookie
export const setCookie = (name: string, value: string, days: number = 365): void => {
  if (typeof document !== 'undefined') {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/;SameSite=Lax`;
  }
};

// Helper function to get a cookie
export const getCookie = (name: string): string | null => {
  if (typeof document !== 'undefined') {
    const nameEQ = `${name}=`;
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
  }
  return null;
};

// Helper function to remove a cookie
export const removeCookie = (name: string): void => {
  if (typeof document !== 'undefined') {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
  }
};

// Helper function to get brand profile ID from cookies
export const getBrandProfileId = (): number | null => {
  const brandProfileId = getCookie('brand_profile_id');
  return brandProfileId ? parseInt(brandProfileId, 10) : null;
};

// Helper function to set brand profile ID in cookies
export const setBrandProfileId = (brandProfileId: number): void => {
  setCookie('brand_profile_id', brandProfileId.toString(), 365);
};

// Helper function to remove brand profile ID from cookies
export const removeBrandProfileId = (): void => {
  removeCookie('brand_profile_id');
};

// Helper function to make MOCK API requests (no backend required)
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const token = getAuthToken();
  
  console.log('Mock API Request:', { endpoint, method: options.method || 'GET', hasToken: !!token });

  // Mock responses based on endpoint
  if (endpoint === '/auth/register' && options.method === 'POST') {
    const userData = JSON.parse(options.body as string) as RegisterUserData;
    const mockUserId = Math.floor(Math.random() * 10000);
    
    // Store user data in localStorage for persistence
    setUserId(mockUserId);
    localStorage.setItem('user_data', JSON.stringify({
      id: mockUserId,
      name: userData.name,
      email: userData.email,
      phone_number: userData.phone_number,
    }));

    return {
      message: 'Registration successful (mock)',
      user: {
        id: mockUserId,
        name: userData.name,
        email: userData.email,
        phone_number: userData.phone_number,
        phone_verified_at: null,
      },
      otp: '123456', // Mock OTP
    } as T;
  }

  if (endpoint === '/auth/verify-phone' && options.method === 'POST') {
    const mockToken = 'mock_token_' + Math.random().toString(36).substring(7);
    const userData = JSON.parse(localStorage.getItem('user_data') || '{}');
    
    setAuthToken(mockToken);
    
    return {
      message: 'Phone verified successfully (mock)',
      token: mockToken,
      user: userData,
    } as T;
  }

  if (endpoint === '/auth/login' && options.method === 'POST') {
    const credentials = JSON.parse(options.body as string) as LoginData;
    const mockToken = 'mock_token_' + Math.random().toString(36).substring(7);
    const mockUserId = Math.floor(Math.random() * 10000);
    
    setAuthToken(mockToken);
    setUserId(mockUserId);
    
    const userData = {
      id: mockUserId,
      name: 'Mock User',
      email: credentials.email,
      phone_number: '+201234567890',
    };
    
    localStorage.setItem('user_data', JSON.stringify(userData));

    return {
      token: mockToken,
      user: userData,
    } as T;
  }

  if (endpoint === '/auth/me' && options.method === 'GET') {
    const userData = JSON.parse(localStorage.getItem('user_data') || '{}');
    return userData as T;
  }

  if (endpoint === '/auth/logout' && options.method === 'POST') {
    removeAuthToken();
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_data');
    
    return {
      message: 'Logout successful (mock)',
    } as T;
  }

  if (endpoint === '/brand-profiles' && options.method === 'POST') {
    const profileData = JSON.parse(options.body as string) as BrandProfileData;
    const mockProfileId = Math.floor(Math.random() * 10000);
    
    setBrandProfileId(mockProfileId);
    
    const mockProfile: BrandProfileResponse = {
      id: mockProfileId,
      userId: profileData.user_id,
      brandName: profileData.brand_name,
      websiteUrl: profileData.website_url || null,
      brandDescription: profileData.brand_description,
      phoneNumber: profileData.phone_number,
      businessEmail: profileData.business_email,
      location: profileData.location,
      brandProfileImage: profileData.brand_profile_image || null,
      brandProfileCoverImage: profileData.brand_profile_cover_image || null,
      brandReference: profileData.brand_reference,
      brandSocialMedia: profileData.brand_social_media.map((social) => ({
        instagramUrl: social.instagram_url,
        facebookUrl: social.facebook_url,
        youtubeUrl: social.youtube_url,
        tiktokUrl: social.tiktok_url,
        twitterUrl: social.twitter_url,
        snapchatUrl: social.snapchat_url,
        linkedinUrl: social.linkedin_url,
      })),
    };
    
    localStorage.setItem('brand_profile', JSON.stringify(mockProfile));
    
    return mockProfile as T;
  }

  if (endpoint.startsWith('/brand-profiles/') && options.method === 'GET') {
    const storedProfile = localStorage.getItem('brand_profile');
    if (storedProfile) {
      return JSON.parse(storedProfile) as T;
    }
    
    // Return mock profile if not found
    return {
      id: 1,
      userId: getUserId() || 1,
      brandName: 'Mock Brand',
      brandDescription: 'Mock brand description',
      phoneNumber: 1234567890,
      businessEmail: 'mock@brand.com',
      location: 'Mock Location',
    } as T;
  }

  if (endpoint === '/influencers' && options.method === 'POST') {
    const profileData = JSON.parse(options.body as string) as InfluencerProfileData;
    const mockProfileId = Math.floor(Math.random() * 10000);
    
    const mockProfile: InfluencerProfileResponse = {
      id: mockProfileId,
      nameAsInId: profileData.name_as_in_id,
      nameOnPlatform: profileData.name_on_platform,
      dateOfBirth: profileData.date_of_birth,
      nationality: profileData.nationality,
      idType: profileData.id_type,
      idNumber: profileData.id_number,
      niche: profileData.niche,
      location: profileData.location,
      age: profileData.age,
      gender: profileData.gender,
      language: profileData.language,
      workingAccount: profileData.working_account ? {
        id: mockProfileId,
        instagramUsername: profileData.working_account.instagram_username,
        instagramNumberOfPosts: profileData.working_account.instagram_number_of_posts,
        instagramAccountLink: profileData.working_account.instagram_account_link,
        instagramFollowersNumber: profileData.working_account.instagram_followers_number,
        tiktokUsername: profileData.working_account.tiktok_username,
        tiktokNumberOfPosts: profileData.working_account.tiktok_number_of_posts,
        tiktokAccountLink: profileData.working_account.tiktok_account_link,
        tiktokFollowersNumber: profileData.working_account.tiktok_followers_number,
        youtubeChannelName: profileData.working_account.youtube_channel_name,
        youtubeNumberOfVideos: profileData.working_account.youtube_number_of_videos,
        youtubeChannelLink: profileData.working_account.youtube_channel_link,
        youtubeSubscribersNumber: profileData.working_account.youtube_subscribers_number,
        facebookPageName: profileData.working_account.facebook_page_name,
        facebookNumberOfPosts: profileData.working_account.facebook_number_of_posts,
        facebookPageLink: profileData.working_account.facebook_page_link,
        facebookFollowersNumber: profileData.working_account.facebook_followers_number,
      } : null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    localStorage.setItem('influencer_profile', JSON.stringify(mockProfile));
    
    return mockProfile as T;
  }

  if (endpoint.startsWith('/influencers/') && options.method === 'GET') {
    const storedProfile = localStorage.getItem('influencer_profile');
    if (storedProfile) {
      return JSON.parse(storedProfile) as T;
    }
    
    // Return mock profile if not found
    return {
      id: 1,
      nameAsInId: 'Mock Influencer',
      nameOnPlatform: '@mockinfluencer',
      niche: 'Fashion',
      location: 'Mock Location',
    } as T;
  }

  // Default mock response for any other endpoint
  console.warn('Unhandled mock endpoint:', endpoint);
  return {} as T;
}

// Authentication APIs
export const authApi = {
  // Register new user
  register: async (userData: RegisterUserData): Promise<RegisterResponse> => {
    return apiRequest<RegisterResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Verify phone number
  verifyPhone: async (data: VerifyPhoneData): Promise<{ message: string; token: string; user: any }> => {
    return apiRequest<{ message: string; token: string; user: any }>('/auth/verify-phone', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Login
  login: async (credentials: LoginData): Promise<LoginResponse> => {
    return apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  // Get current user
  me: async (): Promise<any> => {
    return apiRequest<any>('/auth/me', {
      method: 'GET',
    });
  },

  // Logout
  logout: async (): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/logout', {
      method: 'POST',
    });
  },
};

// Brand Profile APIs
export const brandProfileApi = {
  // Create brand profile
  create: async (profileData: BrandProfileData): Promise<BrandProfileResponse> => {
    return apiRequest<BrandProfileResponse>('/brand-profiles', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  },

  // Get brand profile by ID
  getById: async (id: number): Promise<BrandProfileResponse> => {
    return apiRequest<BrandProfileResponse>(`/brand-profiles/${id}`, {
      method: 'GET',
    });
  },

  // Get brand profile by user ID (fallback method)
  getByUserId: async (userId: number): Promise<BrandProfileResponse> => {
    return apiRequest<BrandProfileResponse>(`/brand-profiles/user/${userId}`, {
      method: 'GET',
    });
  },

  // Update brand profile
  update: async (id: number, profileData: Partial<BrandProfileData>): Promise<BrandProfileResponse> => {
    return apiRequest<BrandProfileResponse>(`/brand-profiles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },
};

// Influencer Profile Types
export interface InfluencerProfileData {
  name_as_in_id: string;
  name_on_platform: string;
  date_of_birth: string;
  nationality: string;
  id_type: string;
  id_number: string;
  niche: string;
  id_photo_front_url?: string;
  id_photo_back_url?: string;
  influencer_image_url?: string;
  location: string;
  age: string;
  gender: string;
  language: string;
  working_account?: {
    instagram_username?: string;
    instagram_number_of_posts?: number;
    instagram_account_link?: string;
    instagram_followers_number?: number;
    tiktok_username?: string;
    tiktok_number_of_posts?: number;
    tiktok_account_link?: string;
    tiktok_followers_number?: number;
    youtube_channel_name?: string;
    youtube_number_of_videos?: number;
    youtube_channel_link?: string;
    youtube_subscribers_number?: number;
    facebook_page_name?: string;
    facebook_number_of_posts?: number;
    facebook_page_link?: string;
    facebook_followers_number?: number;
  };
}

// API Response structure (matches backend camelCase format)
export interface InfluencerProfileResponse {
  id: number;
  nameAsInId: string;
  nameOnPlatform: string;
  dateOfBirth: string;
  nationality: string;
  idType: string;
  idNumber: string;
  niche: string;
  idPhotoFrontUrl?: string;
  idPhotoBackUrl?: string;
  influencerImageUrl?: string;
  location: string;
  age: string;
  gender: string;
  language: string;
  workingAccount?: {
    id: number;
    instagramUsername?: string;
    instagramNumberOfPosts?: number;
    instagramAccountLink?: string;
    instagramFollowersNumber?: number;
    tiktokUsername?: string;
    tiktokNumberOfPosts?: number;
    tiktokAccountLink?: string;
    tiktokFollowersNumber?: number;
    youtubeChannelName?: string;
    youtubeNumberOfVideos?: number;
    youtubeChannelLink?: string;
    youtubeSubscribersNumber?: number;
    facebookPageName?: string;
    facebookNumberOfPosts?: number;
    facebookPageLink?: string;
    facebookFollowersNumber?: number;
  } | null;
  createdAt: string;
  updatedAt: string;
}

// Influencer Profile APIs
export const influencerProfileApi = {
  // Create influencer profile
  create: async (profileData: InfluencerProfileData): Promise<InfluencerProfileResponse> => {
    return apiRequest<InfluencerProfileResponse>('/influencers', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  },

  // Get influencer profile by ID
  getById: async (id: number): Promise<InfluencerProfileResponse> => {
    return apiRequest<InfluencerProfileResponse>(`/influencers/${id}`, {
      method: 'GET',
    });
  },

  // Get all influencer profiles
  getAll: async (): Promise<InfluencerProfileResponse[]> => {
    return apiRequest<InfluencerProfileResponse[]>('/influencers', {
      method: 'GET',
    });
  },

  // Get current user's influencer profile
  getMe: async (): Promise<InfluencerProfileResponse> => {
    return apiRequest<InfluencerProfileResponse>('/influencers/me', {
      method: 'GET',
    });
  },

  // Update influencer profile
  update: async (id: number, profileData: Partial<InfluencerProfileData>): Promise<InfluencerProfileResponse> => {
    return apiRequest<InfluencerProfileResponse>(`/influencers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  // Delete influencer profile
  delete: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/influencers/${id}`, {
      method: 'DELETE',
    });
  },
};



