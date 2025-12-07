import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ShippingAddress } from "~/services/shippingAddress";

// Define the shape of your campaign state
interface CampaignState {
  activeStep: number;
  shippingAddress: ShippingAddress | null;
  productPhoto: File | null;
  submittedContent: File[];
}

// Define the functions you'll need to update the state
interface CampaignContextType extends CampaignState {
  setCampaignStep: (step: number) => void;
  saveShippingAddress: (address: ShippingAddress) => void;
  saveProductPhoto: (file: File | null) => void;
  saveSubmittedContent: (files: File[]) => void;
  resetCampaign: () => void;
}

// Create the context
const CampaignContext = createContext<CampaignContextType | undefined>(
  undefined,
);

// Initial state for a new campaign
const initialState: CampaignState = {
  activeStep: 1,
  shippingAddress: null,
  productPhoto: null,
  submittedContent: [],
};

// Create the Provider component
export const CampaignProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [activeStep, setActiveStep] = useState(initialState.activeStep);
  const [shippingAddress, setShippingAddress] = useState(
    initialState.shippingAddress,
  );
  const [productPhoto, setProductPhoto] = useState(initialState.productPhoto);
  const [submittedContent, setSubmittedContent] = useState(
    initialState.submittedContent,
  );

  const setCampaignStep = (step: number) => {
    setActiveStep(step);
  };

  const saveShippingAddress = (address: ShippingAddress) => {
    setShippingAddress(address);
    // Also save to localStorage for persistence across browser refreshes
    localStorage.setItem("campaignShippingAddress", JSON.stringify(address));
  };

  const saveProductPhoto = (file: File | null) => {
    setProductPhoto(file);
  };

  const saveSubmittedContent = (files: File[]) => {
    setSubmittedContent(files);
  };

  const resetCampaign = () => {
    setActiveStep(initialState.activeStep);
    setShippingAddress(initialState.shippingAddress);
    setProductPhoto(initialState.productPhoto);
    setSubmittedContent(initialState.submittedContent);
    localStorage.removeItem("campaignShippingAddress");
  };

  // Load address from localStorage on initial load
  useEffect(() => {
    const savedAddress = localStorage.getItem("campaignShippingAddress");
    if (savedAddress) {
      setShippingAddress(JSON.parse(savedAddress));
    }
  }, []);

  return (
    <CampaignContext.Provider
      value={{
        activeStep,
        shippingAddress,
        productPhoto,
        submittedContent,
        setCampaignStep,
        saveShippingAddress,
        saveProductPhoto,
        saveSubmittedContent,
        resetCampaign,
      }}
    >
      {children}
    </CampaignContext.Provider>
  );
};

// Create a custom hook to easily use the context
export const useCampaign = () => {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error("useCampaign must be used within a CampaignProvider");
  }
  return context;
};
