import React, { useState } from "react";
import { Link } from "react-router";
import { ChevronLeft } from "lucide-react";
import { CampaignStepper } from "../../Request/CampaignStepper";
import worried from "~/components/images/Worried-amico 2.png";

export const RejectOfferPage = ({ onBack }: { onBack: () => void }) => {
  const [selectedReason, setSelectedReason] = useState("other");
  const [additionalDetails, setAdditionalDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(
      "Rejecting with reason:",
      selectedReason,
      "Details:",
      additionalDetails,
    );
    // Handle submission here (e.g., API call)
    // After successful submission, you might navigate away or call onBack
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button & Title */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-gray-600"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold text-[#1F1F1EDE]">
            Instagram Campaign for New Product Launch
          </h1>
        </div>

        {/* Campaign Stepper */}
        <CampaignStepper activeStep={1} />

        {/* Reject Form Section */}
        <div className=" bg-white p-5 rounded-xl ">
          <h2 className="text-xl font-semibold text-[#1F1F1EDE] mb-8">
            What is the main reason for rejecting this offer?
          </h2>

          <div className="flex justify-between items-evenly">
            <form onSubmit={handleSubmit} className="flex gap-8">
              {/* Left Column - Form */}
              <div className="flex-1">
                <div className="space-y-4 mb-8">
                  {/* Radio Options */}
                  {[
                    { id: "not-available", label: "Not Availiable" },
                    { id: "niche-mismatch", label: "Don't match my Niche" },
                    {
                      id: "terms-issue",
                      label: "Unclear terms or contract issue",
                    },
                    { id: "other", label: "Other" },
                  ].map((option) => (
                    <label className="relative flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="rejection-reason"
                        value={option.id}
                        checked={selectedReason === option.id}
                        onChange={(e) => setSelectedReason(e.target.value)}
                        className="appearance-none w-6 h-6 border-2 border-gray-300 rounded-full checked:bg-gradient-to-br checked:from-[#FF057C] checked:via-[#F77839] checked:to-[#FFAE3A] checked:border-none"
                      />
                      <span className="text-[#01010199] text-xs">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
                {/* Text Area */}
                <textarea
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(e.target.value)}
                  placeholder="Please Right The Real Reason"
                  className="w-full h-40 p-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                {/* Reject Button */}
                <Link to="/requests">
                  <button
                    type="submit"
                    className="mt-8 w-48 py-3 px-6 bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white font-semibold rounded-lg hover:shadow-lg transition-shadow"
                  >
                    Reject Offer
                  </button>
                </Link>
              </div>
            </form>
            {/* Right Column - Illustration */}
            <div className="flex-1 flex items-center justify-end">
              <img
                src={worried}
                alt="Person contemplating rejection"
                className="w-[40%] max-w-sm"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
