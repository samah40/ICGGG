"use client";

import { CheckCircle2, Shield, Package } from "lucide-react";
import { useState } from "react";
import ShippingAddressForm from "./shipping-address";
import { Navigate, useNavigate } from "react-router";

export default function ({
  onReject,
  setActiveTab,
  onAccept,
}: {
  onReject?: () => void;
  onAccept?: () => void;
  setActiveTab?: (tab: string) => void;
}) {
  const [showShippingForm, setShowShippingForm] = useState(false);
  const navigate = useNavigate();
  return (
    <div className=" bg-white p-4 flex flex-col gap-4">
      <h2 className="font-semibold text-xl text-gray-900">Contract Details</h2>
      {/* Scope of Work Section */}
      <div className=" bg-[#B0B3B84D] rounded-lg p-6 border border-gray-200">
        <div className="flex items-center gap-3 ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={32}
            height={32}
            viewBox="0 0 32 32"
          >
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop
                  offset="0%"
                  style={{ stopColor: "#FF057C", stopOpacity: 1 }}
                />
                <stop
                  offset="50%"
                  style={{ stopColor: "#F77839", stopOpacity: 1 }}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "#FFAE3A", stopOpacity: 1 }}
                />
              </linearGradient>
            </defs>
            <path
              fill="url(#grad1)"
              d="M4 4v24h24V12.187l-2 2V26H6V6h19.813l2-2zm23.28 3.28L16 18.563l-4.28-4.28l-1.44 1.437l5 5l.72.686l.72-.687l12-12l-1.44-1.44z"
            />
          </svg>

          <h3 className="text[22px] font-medium  text-gray-900">
            Scope of Work
          </h3>
        </div>

        <p className="text-[#01010199] font-light text-sm mb-4">
          The influencer agrees to deliver the following content:
        </p>

        <ul className="space-y-3">
          {[
            "3 Instagram feed posts featuring the product",
            "2 Instagram stories with swipe-up link",
            "1 Instagram Reels (30-60 seconds)",
            "1 TikTok video (similar content as Reels)",
            " All content to include hashtags: #SummerCollection #BrandPartner",
          ].map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 flex-none"
                viewBox="0 0 24 24"
              >
                <defs>
                  <linearGradient
                    id="grad2"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      style={{ stopColor: "#FF057C", stopOpacity: 1 }}
                    />
                    <stop
                      offset="50%"
                      style={{ stopColor: "#F77839", stopOpacity: 1 }}
                    />
                    <stop
                      offset="100%"
                      style={{ stopColor: "#FFAE3A", stopOpacity: 1 }}
                    />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#grad2)"
                  fillRule="evenodd"
                  d="M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18m-.232-5.36l5-6l-1.536-1.28l-4.3 5.159l-2.225-2.226l-1.414 1.414l3 3l.774.774z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <span className="text-[#01010199] font-medium text-xs md:text-sm ">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Rights & Conditions Section */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M26.6663 17.3333C26.6663 23.9999 21.9997 27.3333 16.453 29.2666C16.1626 29.365 15.8471 29.3603 15.5597 29.2533C9.99967 27.3333 5.33301 23.9999 5.33301 17.3333V7.99995C5.33301 7.64633 5.47348 7.30719 5.72353 7.05714C5.97358 6.80709 6.31272 6.66662 6.66634 6.66662C9.33301 6.66662 12.6663 5.06662 14.9863 3.03995C15.2688 2.79861 15.6281 2.66602 15.9997 2.66602C16.3712 2.66602 16.7305 2.79861 17.013 3.03995C19.3463 5.07995 22.6663 6.66662 25.333 6.66662C25.6866 6.66662 26.0258 6.80709 26.2758 7.05714C26.5259 7.30719 26.6663 7.64633 26.6663 7.99995V17.3333Z"
              stroke="url(#paint0_linear_1790_46696)"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <defs>
              <linearGradient
                id="paint0_linear_1790_46696"
                x1="1.12856"
                y1="11.5608"
                x2="25.8604"
                y2="29.2586"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#FF057C" />
                <stop offset="0.606785" stop-color="#F87839" />
                <stop offset="1" stop-color="#FFAE3A" />
              </linearGradient>
            </defs>
          </svg>

          <h3 className="text-lg font-bold text-gray-500">
            Rights & Conditions
          </h3>
        </div>

        <div className="space-y-6">
          {[
            {
              label: "Usage Rights:",
              text: " The brand is granted non-exclusive rights to repost and use the content on their own social media channels and website for a period of 6\n  months from the date of publication.",
            },
            {
              label: "Exclusivity:",
              text: "    The brand is granted non-exclusive rights to repost and use the content on their own social media channels and website for a period of 6\n    months from the date of publication.",
            },
            {
              label: "Cancellation:",
              text: "The brand is granted non-exclusive rights to repost and use the content on their own social media channels and website for a period of 6\n months from the date of publication.",
            },
            {
              label: "Disclosure:",
              text: "  The brand is granted non-exclusive rights to repost and use the content on their own social media channels and website for a period of 6\n  months from the date of publication.",
            },
          ].map((item, idx) => (
            <div key={idx} className="mb-4 flex flex-col gap-2">
              <p className="font-semibold text-gray-500 mb-2">{item.label}</p>
              <p className="text-gray-400 text-light text-sm">{item.text}</p>
            </div>
          ))}
        </div>

        <p className="text-[#01010199] text-sm mt-6 pt-6 font-medium">
          By accepting this contract, you agree to all terms and conditions
          outlined in this
          <br className="hidden lg:block" />
          document. For the complete terms, please refer to the full contract
          document.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-6 justify-between">
        <button
          onClick={onAccept}
          className="flex-1 bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition"
        >
          Accept the campaign
        </button>
        <button
          onClick={() => navigate("/messages")}
          className="flex-1 border-2 cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-lg border-gray-300 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 1024 1024"
          >
            <path
              fill="currentColor"
              d="m174.72 855.68l130.048-43.392l23.424 11.392C382.4 849.984 444.352 864 512 864c223.744 0 384-159.872 384-352c0-192.832-159.104-352-384-352S128 319.168 128 512a341.12 341.12 0 0 0 69.248 204.288l21.632 28.8l-44.16 110.528zm-45.248 82.56A32 32 0 0 1 89.6 896l56.512-141.248A405.12 405.12 0 0 1 64 512C64 299.904 235.648 96 512 96s448 203.904 448 416s-173.44 416-448 416c-79.68 0-150.848-17.152-211.712-46.72l-170.88 56.96z"
            ></path>
          </svg>
          Request Changes
        </button>
        <button
          onClick={onReject}
          className="flex-1 bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-gray-400 transition cursor-pointer"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
