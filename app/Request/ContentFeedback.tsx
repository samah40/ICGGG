import React, { useState } from "react";
import influencerImg from "~/components/images/influencerImg.png";
import brandImg from "~/components/images/brandImg.png";
import { useNavigate } from "react-router";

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

const ContentFeedback = () => {
  const [showFeedbackId, setShowFeedbackId] = useState<number | null>(null);

  const navigate = useNavigate();

  const toggleFeedback = (id: number) => {
    setShowFeedbackId(showFeedbackId === id ? null : id);
  };

  return (
    <div className="p-6 bg-white min-h-screen overflow-x-hidden">
      <h1 className="text-2xl font-semibold mb-6">Upload Content</h1>
      <div className="space-y-4">
        {uploadedFiles.map((file) => (
          <div
            key={file.id}
            className="bg-[#FAFAF9] p-4 rounded-lg shadow-md flex flex-col space-y-2 w-full"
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
              <div className="flex gap-3">
                <span
                  className={`px-3 py-1 rounded-full font-medium  text-sm flex gap-2 cursor-pointer ${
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
                    xmlns="http://www.w3.org/2000/svg"
                    width={14}
                    height={14}
                    viewBox="0 0 1024 1024"
                  >
                    <path
                      fill="currentColor"
                      d="m174.72 855.68l130.048-43.392l23.424 11.392C382.4 849.984 444.352 864 512 864c223.744 0 384-159.872 384-352c0-192.832-159.104-352-384-352S128 319.168 128 512a341.12 341.12 0 0 0 69.248 204.288l21.632 28.8l-44.16 110.528zm-45.248 82.56A32 32 0 0 1 89.6 896l56.512-141.248A405.12 405.12 0 0 1 64 512C64 299.904 235.648 96 512 96s448 203.904 448 416s-173.44 416-448 416c-79.68 0-150.848-17.152-211.712-46.72l-170.88 56.96z"
                    ></path>
                  </svg>
                </span>
              </div>
            </div>

            <button
              onClick={() => toggleFeedback(file.id)}
              className="text-[#F98467] text-xl font-medium self-center md:self-end flex gap-3"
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
              <div>
                <div className="flex flex-col items-start justify-center gap-4 w-full bg-[#B0B3B84D] rounded-xl p-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={brandImg}
                      alt="brandImg"
                      className="w-7 h-7 object-cover rounded"
                    />
                    <h2>Sarah Johnson</h2>
                  </div>

                  <div className="flex flex-col items-start gap-3 md:ml-[calc(50px+0.75rem)]">
                    <span className=" p-1 rounded text-[#01010199] text-xs max-w-full whitespace-pre-wrap ">
                      {file.feedback}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentFeedback;
