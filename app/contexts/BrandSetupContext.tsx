import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

// Types for the brand setup form data
export interface BrandSetupData {
  // Account Setup
  name?: string;
  email?: string;
  password?: string; // Temporarily stored for auto-login after verification
  phoneNumber?: string;

  // Brand Info
  brandName?: string;
  websiteURL?: string;
  brandDescription?: string;
  instagram?: string;
  instagramLink?: string;
  facebook?: string;
  facebookLink?: string;
  youtube?: string;
  youtubeLink?: string;
  tiktok?: string;
  tiktokLink?: string;
  twitter?: string;
  twitterLink?: string;
  linkedin?: string;
  linkedinLink?: string;
  snapchat?: string;
  snapchatLink?: string;

  // Contact Info
  businessNumber?: string;
  businessEmail?: string;
  location?: string;
  numberOfEmployees?: number;

  // Brand Niche
  brandNiche?: string[];

  // Keywords
  brandKeywords?: string[];

  // Brand Aims
  brandAims?: string[];

  // Campaign Platforms
  campaignPlatforms?: string[];
}

interface BrandSetupContextType {
  formData: BrandSetupData;
  updateFormData: (data: Partial<BrandSetupData>) => void;
  resetFormData: () => void;
}

const BrandSetupContext = createContext<BrandSetupContextType | undefined>(
  undefined,
);

export const useBrandSetup = () => {
  const context = useContext(BrandSetupContext);
  if (!context) {
    throw new Error("useBrandSetup must be used within a BrandSetupProvider");
  }
  return context;
};

interface BrandSetupProviderProps {
  children: React.ReactNode;
}

export const BrandSetupProvider: React.FC<BrandSetupProviderProps> = ({
  children,
}) => {
  // Initialize with empty object to ensure consistent SSR and client rendering
  const [formData, setFormData] = useState<BrandSetupData>({});

  // Load from sessionStorage only on client-side after mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("brandSetup");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setFormData(parsed);
        }
      }
    } catch (error) {
      console.warn(
        "Failed to load brand setup data from session storage:",
        error,
      );
    }
  }, []);

  // Save formData to sessionStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        // Only save if formData has content (avoid saving empty object on initial mount)
        if (Object.keys(formData).length > 0) {
          sessionStorage.setItem("brandSetup", JSON.stringify(formData));
        }
      } catch (error) {
        console.warn(
          "Failed to save brand setup data to session storage:",
          error,
        );
      }
    }
  }, [formData]);

  // Memoize updateFormData to avoid unnecessary re-renders
  const updateFormData = useCallback((data: Partial<BrandSetupData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  }, []);

  const resetFormData = useCallback(() => {
    setFormData({});
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem("brandSetup");
      } catch (error) {
        console.warn(
          "Failed to clear brand setup data from session storage:",
          error,
        );
      }
    }
  }, []);

  return (
    <BrandSetupContext.Provider
      value={{ formData, updateFormData, resetFormData }}
    >
      {children}
    </BrandSetupContext.Provider>
  );
};
