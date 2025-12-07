import React, { createContext, useContext, useState } from 'react';

// Types for the influencer setup form data
export interface InfluencerSetupData {
  // Account Setup
  name?: string;
  email?: string;
  password?: string;
  phoneNumber?: string;
  
  // Influencer Information
  influencerName?: string;
  displayName?: string;
  birthDate?: string;
  nationality?: string;
  idType?: string;
  idNumber?: string;
  
  // Working Accounts
  selectedPlatforms?: string[];
  platformData?: Record<
    string,
    {
      link: string;
      followers: string;
      pageLikes?: string;
      numberOfPosts: string;
    }
  >;
  // numberOfPosts removed from here
  
  // Performance Niche
  niche?: string;
  location?: string;
  age?: string;
  gender?: string;
  contentLanguage?: string;
  
  // Content Specs
  platform_video_1_url?: string;
  platform_video_2_url?: string;
}

interface InfluencerSetupContextType {
  formData: InfluencerSetupData;
  updateFormData: (data: Partial<InfluencerSetupData>) => void;
  resetFormData: () => void;
}

const InfluencerSetupContext = createContext<InfluencerSetupContextType | undefined>(undefined);

export const useInfluencerSetup = () => {
  const context = useContext(InfluencerSetupContext);
  if (!context) {
    throw new Error('useInfluencerSetup must be used within an InfluencerSetupProvider');
  }
  return context;
};

interface InfluencerSetupProviderProps {
  children: React.ReactNode;
}

export const InfluencerSetupProvider: React.FC<InfluencerSetupProviderProps> = ({ children }) => {
  const [formData, setFormData] = useState<InfluencerSetupData>({});

  const updateFormData = (data: Partial<InfluencerSetupData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const resetFormData = () => {
    setFormData({});
  };

  return (
    <InfluencerSetupContext.Provider value={{ formData, updateFormData, resetFormData }}>
      {children}
    </InfluencerSetupContext.Provider>
  );
};

