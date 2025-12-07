import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

// --- MOCK ASSETS (replace with your actual imports) ---
import influencerImg from "~/components/images/influencerImg.png";
import brandImg from "~/components/images/brandImg.png";
// --- END MOCK ASSETS ---

const uploadedFiles = [
  {
    id: 1,
    name: "summer_outfit_post_1.jpg",
    date: "March 15, 2024",
    status: "Rejected",
    feedback:
      "Thanks for uploading the reel! It needs a few tweaks to better match our brand style mainly in color grading and lighting\n balance (the blues should pop more).\n Let me know if you’d like to discuss the details or have any questions before editing.",
  },
  {
    id: 2,
    name: "summer_outfit_post_1.jpg",
    date: "March 15, 2024",
    status: "Rejected",
    feedback:
      "Thanks for uploading the reel! It needs a few tweaks to better match our brand style mainly in color grading and lighting\n balance (the blues should pop more).\n Let me know if you’d like to discuss the details or have any questions before editing.",
  },
  {
    id: 3,
    name: "summer_outfit_post_1.jpg",
    date: "March 15, 2024",
    status: "Accepted",
    feedback:
      "Great work on the first post! The lighting and composition are perfect. For the reel, could you please adjust the color\n grading to match our brand guidelines? The blues should be more vibrant",
  },
  {
    id: 4,
    name: "summer_outfit_post_1.jpg",
    date: "March 15, 2024",
    status: "Accepted",
    feedback:
      "Great work on the first post! The lighting and composition are perfect. For the reel, could you please adjust the color\n grading to match our brand guidelines? The blues should be more vibrant",
  },
];

export const ContentFeedback = ({
  onReviewRating,
}: {
  onReviewRating?: () => void;
}) => {
  const navigate = useNavigate();

  const [showFeedbackId, setShowFeedbackId] = useState<number | null>(null);

  const toggleFeedback = (id: number) => {
    setShowFeedbackId(showFeedbackId === id ? null : id);
  };

  return (
    <div className="p-6 bg-white min-h-screen overflow-x-hidden">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        Upload Content
      </h1>
      <div className="space-y-4">
        {uploadedFiles.map((file) => (
          <div
            key={file.id}
            className="bg-[#FAFAF9] transition-all duration-300 p-4 rounded-lg shadow-md flex flex-col space-y-2 w-full"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-5 w-full">
              <div className="flex items-center space-x-4">
                <img
                  src={influencerImg}
                  alt={file.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <p className="font-medium text-xs">{file.name}</p>
                  <p className="text-[#01010199] text-xs">
                    Uploaded on {file.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <span
                  className={`px-3 py-2 rounded-full font-medium  text-sm flex gap-2 cursor-pointer ${
                    file.status === "Accepted"
                      ? "bg-green-500"
                      : "bg-red-100 text-[#D40000] "
                  }`}
                >
                  {file.status === "Rejected" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                    >
                      <mask id="SVG493HxbpH">
                        <g
                          fill="none"
                          stroke="#fff"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                        >
                          <path
                            fill="#fff"
                            fillOpacity={0}
                            strokeDasharray={64}
                            strokeDashoffset={64}
                            d="M12 3c4.97 0 9 4.03 9 9c0 4.97 -4.03 9 -9 9c-4.97 0 -9 -4.03 -9 -9c0 -4.97 4.03 -9 9 -9Z"
                          >
                            <animate
                              fill="freeze"
                              attributeName="fill-opacity"
                              begin="0.6s"
                              dur="0.5s"
                              values="0;1"
                            ></animate>
                            <animate
                              fill="freeze"
                              attributeName="stroke-dashoffset"
                              dur="0.6s"
                              values="64;0"
                            ></animate>
                          </path>
                          <path
                            stroke="#000"
                            strokeDasharray={8}
                            strokeDashoffset={8}
                            d="M12 12l4 4M12 12l-4 -4M12 12l-4 4M12 12l4 -4"
                          >
                            <animate
                              fill="freeze"
                              attributeName="stroke-dashoffset"
                              begin="1.1s"
                              dur="0.2s"
                              values="8;0"
                            ></animate>
                          </path>
                        </g>
                      </mask>
                      <rect
                        width={24}
                        height={24}
                        fill="currentColor"
                        mask="url(#SVG493HxbpH)"
                      ></rect>
                    </svg>
                  )}
                  {file.status}
                </span>
                <span
                  onClick={() => {
                    navigate("/messages");
                  }}
                  className="cursor-pointer rounded-full bg-white p-2 border-gray-300"
                >
                  <svg
                    width={42}
                    height={40}
                    viewBox="0 0 42 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="42" height="40" rx="20" fill="white" />
                    <rect
                      x="0.5"
                      y="0.5"
                      width="41"
                      height="39"
                      rx="19.5"
                      stroke="#B0B3B8"
                      stroke-opacity="0.3"
                    />
                    <g clip-path="url(#clip0_2056_11720)">
                      <path
                        d="M21.0001 26.6666C24.682 26.6666 27.6667 23.6818 27.6667 19.9999C27.6667 16.318 24.682 13.3333 21.0001 13.3333C17.3182 13.3333 14.3334 16.318 14.3334 19.9999C14.3334 21.0664 14.5838 22.0743 15.0291 22.9682C15.1474 23.2058 15.1868 23.4773 15.1182 23.7337L14.7211 25.2177C14.5487 25.8619 15.1381 26.4513 15.7823 26.2789L17.2663 25.8818C17.5227 25.8132 17.7942 25.8526 18.0318 25.9709C18.9257 26.4162 19.9336 26.6666 21.0001 26.6666Z"
                        stroke="#1C274C"
                        stroke-width="1.5"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_2056_11720">
                        <rect
                          width="16"
                          height="16"
                          fill="white"
                          transform="translate(13 12)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
              </div>
            </div>

            <button
              onClick={() => toggleFeedback(file.id)}
              className="text-[#F98467] text-xl font-medium self-center transition-all duration-300 md:self-end flex gap-3"
            >
              {showFeedbackId === file.id
                ? "Hide Brand Feedback"
                : "Show Brand Feedback"}
              {showFeedbackId && (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="m19 15l-7-6l-7 6"
                    ></path>
                  </svg>
                </>
              )}
              {!showFeedbackId && (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="m19 9l-7 6l-7-6"
                    ></path>
                  </svg>
                </>
              )}
            </button>

            {showFeedbackId === file.id && (
              <div className="flex transition-all duration-300 flex-col items-start justify-center gap-4 w-full bg-[#B0B3B84D] rounded-xl p-2">
                <div className="flex items-center gap-3">
                  <img
                    src={brandImg}
                    alt="brandImg"
                    className="w-7 h-7 object-cover rounded"
                  />
                  <h2 className="text-sm font-medium text-gray-900">
                    Sarah Johnson
                  </h2>
                </div>

                <span className=" p-1 rounded text-[#01010199] text-xs max-w-full whitespace-pre-wrap ">
                  {file.feedback}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
      <button
        onClick={() => onReviewRating?.()}
        className="mt-4 w-full px-8 py-4 hover:scale-105 transition-all duration-300 bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white text-base rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Lets rate the campaign
      </button>
    </div>
  );
};
