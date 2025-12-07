import React from "react";
import { useNavigate } from "react-router-dom";

export const CampaignOverview = ({
  onReject,
  setActiveTab,
  onAccept,
}: {
  onReject?: () => void;
  onAccept?: () => void;
  setActiveTab?: (tab: string) => void;
}) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-4 sm:space-y-6 bg-white p-4 sm:p-6 rounded-xl">
      {/* Campaign Overview Title */}
      <div>
        <h2 className="text-lg sm:text-xl md:text-[22px] font-semibold text-[#1F2937] mb-4 sm:mb-6">
          Campaign Overview
        </h2>
      </div>

      {/* Top Row - Brand Info & Campaign Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Brand Information */}
        <div className="bg-gray-100 rounded-lg p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-[#1C1C1E] mb-4 sm:mb-6">
            Brand Information
          </h3>
          <div className="flex gap-4 mb-6 items-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
              alt="Brand Logo"
              className="w-20 h-20 rounded-full "
            />
            <div>
              <h4 className="font-bold text-[#1C1C1E]">LuxeBeauty</h4>
              <p className="text-sm text-[#01010199]">Skincare & Cosmetics</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Industry:</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Beauty & Cosmetics
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Campaign Type:</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Product Launch
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">
                Previous Collaborations:
              </span>
              <span className="font-medium text-sm text-[#1C1C1E]">No</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Rate</span>
              <span className="font-medium text-sm text-[#1C1C1E]">4.5</span>
            </div>
          </div>
        </div>

        {/* Campaign Details */}
        <div className="bg-gray-100 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#1C1C1E] mb-6">
            Campaign Details
          </h3>
          <div className="space-y-8">
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Campaign name</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                New Skincare Product Launch
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Content Format:</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                1 Instagram reel
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Duration:</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                30 Days
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Start Date:</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                15 june.2026
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Target Audience</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Women 18-35 (USA, Canada)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row - Pricing & Timeline and Campaign Goals */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Pricing & Timeline */}
        <div className="bg-gray-100 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#1C1C1E] mb-6">
            Pricing & Timeline
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Budget</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Fixed Price $500
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Deadline</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Oct 15, 2025
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Payment Method</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Verified
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Status</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                In Escrow
              </span>
            </div>
          </div>
        </div>

        {/* Campaign Goals */}
        <div className="bg-gray-100 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#1C1C1E] mb-6">
            Campaign Goals
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Expected Reach</span>
              <span className="font-medium text-sm text-[#1C1C1E]">50K+</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Engagement Goal</span>
              <span className="font-medium text-sm text-[#1C1C1E]">5%+</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Brand Awareness</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                Boost recognition for the new skincare line
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#01010199] text-xs">Conversions Goal</span>
              <span className="font-medium text-sm text-[#1C1C1E]">
                At least 300 purchases
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6">
        <button
          onClick={() => setActiveTab?.("contract")}
          className="text-white bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] font-bold py-3 px-4 sm:px-6 rounded-lg hover:shadow-lg transition text-sm sm:text-base"
        >
          Continue to Contract Details
        </button>
        <button
          onClick={onReject}
          className="bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-gray-400 transition"
        >
          Reject
        </button>
      </div>
    </div>
  );
};
