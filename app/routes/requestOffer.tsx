import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, Menu, X } from "lucide-react";

import { useCampaign } from "~/contexts/CampaignContext"; // <--- IMPORT

// Import components
import { CampaignStepper } from "~/Request/CampaignStepper";
import { CampaignOverview } from "~/components/campaign/CampaignOverview";
import { ContractDetails } from "~/components/campaign/ContractDetails";
import { ProductShipmentWrapper } from "~/components/campaign/ProductShipmentWrapper";
import { ContentSubmission } from "~/components/campaign/ContentSubmission";
import { ContentFeedback } from "~/components/campaign/ContentFeedback";
import { RejectOfferPage } from "~/components/campaign/RejectOfferPage";
import Header from "~/components/separateComponents/Header";
import { CampaignReview } from "~/components/campaign/ReviewAndRating";

// This is your main 'Page' component
export default function RequestOffer() {
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    activeStep,
    setCampaignStep,
    resetCampaign, // <-- Get reset function
  } = useCampaign(); // <--- USE CONTEXT

  const [showRejectForm, setShowRejectForm] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Active tab is now controlled by the URL
  const activeTab = searchParams.get("tab") || "overview";
  const setActiveTab = (tabId: string) => {
    setSearchParams({ tab: tabId });
  };

  // Reset campaign state when component mounts (or on a "start new campaign" button)
  // For this example, we'll reset if we're on step 1 and the tab is overview
  useEffect(() => {
    if (activeStep === 1 && activeTab === "overview") {
      // Uncomment this line if you want to clear data every time you visit the start
      // resetCampaign();
    }
  }, []); // Be careful with this, you might want to reset explicitly

  // --- State Handlers ---
  const handleAccept = () => {
    setCampaignStep(2); // Move to "Accepted" step
    setActiveTab("product-shipment"); // Switch view to the next logical tab
  };

  const handleProductPicturesSubmit = () => {
    setCampaignStep(3); // Move to "Content Submitted" step
    setActiveTab("content-submission"); // Switch view to the next logical tab
  };

  const handleContentUploaded = () => {
    setCampaignStep(4); // Moves to "Analytics" (or feedback)
    setActiveTab("content-feedback"); // Show feedback tab
  };
  const handleReviewRating = () => {
    setCampaignStep(5); // Moves to "Analytics" (or feedback)
    setActiveTab("review-rating"); // Show feedback tab
  };
  // ---

  if (showRejectForm) {
    return <RejectOfferPage onBack={() => setShowRejectForm(false)} />;
  }

  const tabs = [
    { id: "overview", label: "Overview", visible: true },
    { id: "contract", label: "Contract Details", visible: true },
    {
      id: "product-shipment",
      label: "Product Shipment",
      visible: activeStep >= 2,
    },
    {
      id: "content-submission",
      label: "Content Submission",
      visible: activeStep >= 3,
    },

    {
      id: "content-feedback",
      label: "Content Feedback",
      visible: activeStep >= 4, // Show once submission starts
    },
    {
      id: "review-rating",
      label: "Review & Rating",
      visible: activeStep >= 5,
    },
    // Add Analytics tab here based on your designs
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-4 py-6 sm:py-8">
        {/* Back Button & Title */}
        <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
          <Link to="/requests" className="text-gray-400 hover:text-gray-600">
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            Instagram Campaign for New Product Launch
          </h1>
        </div>

        {/* Campaign Stepper */}
        <CampaignStepper activeStep={activeStep} />

        {/* Dynamic Tabs */}
        <div className="relative mt-8">
          {/* Mobile Burger Menu Button */}
          <div className="md:hidden flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-2 text-gray-700 font-medium"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
              <span>
                {tabs.find((tab) => tab.id === activeTab)?.label || "Menu"}
              </span>
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 mb-6">
              {tabs
                .filter((tab) => tab.visible)
                .map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left py-3 px-4 font-medium transition border-l-4 ${
                      activeTab === tab.id
                        ? "bg-gray-50 text-gray-900 border-gray-900"
                        : "text-gray-500 border-transparent hover:bg-gray-50 hover:text-gray-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
            </div>
          )}

          {/* Desktop Horizontal Tabs */}
          <div className="hidden md:flex gap-8 border-b border-gray-200 mb-8">
            {tabs
              .filter((tab) => tab.visible)
              .map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 font-medium border-b-2 transition whitespace-nowrap ${
                    activeTab === tab.id
                      ? "text-gray-900 border-gray-900"
                      : "text-gray-500 border-transparent hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <CampaignOverview
            onReject={() => setShowRejectForm(true)}
            onAccept={handleAccept}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === "contract" && (
          <ContractDetails
            onReject={() => setShowRejectForm(true)}
            onAccept={handleAccept}
            activeStep={activeStep}
          />
        )}

        {activeTab === "product-shipment" && (
          <ProductShipmentWrapper
            onProductPicturesSubmit={handleProductPicturesSubmit}
          />
        )}

        {activeTab === "content-submission" && (
          <ContentSubmission onContentUploaded={handleContentUploaded} />
        )}

        {activeTab === "content-feedback" && (
          <ContentFeedback onReviewRating={handleReviewRating} />
        )}
        {activeTab === "review-rating" && <CampaignReview />}
      </main>
    </div>
  );
}
