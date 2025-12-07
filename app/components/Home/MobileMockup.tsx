import React from "react";

import video from "~/components/images/herovideo.mp4";

import { ChartColumn, Check } from "lucide-react";
import { Instagram } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const MobileMockup = () => {
  return (
    <>
      <style>{`
        @keyframes gentle-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); } /* <-- CONTROL HEIGHT HERE */
        }
        .animate-float {
          animation: gentle-float 2s infinite ease-in-out; /* <-- CONTROL SPEED HERE */
        }
      `}</style>
      <div className="hidden 2xl:block absolute top-[-50px] z-20 right-60">
        {/* Phone Frame */}
        <div
          style={{ width: "330px", height: "700px" }}
          className="bg-black rounded-4xl border-2 border-gray-200 p-2 shadow-2xl"
        >
          <video
            className="w-full h-full rounded-4xl object-fill "
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        {/* Floating Elements */}
        {/* <div className=" */}
        <svg
          className="animate-float w-[160px] h-[120px] absolute  top-60 right-70 z-[-1] transform -rotate-20 text-2xl shadow-lg hidden lg:block drop-shadow-xl "
          width="100%"
          height="100%"
          viewBox="0 0 160 120"
        >
          <defs>
            <mask id="knockout-mask-demo">
              {/* White = Keep (The Box) */}
              <rect width="100%" height="100%" fill="white" rx="16" />
              {/* Black = Cut (The Text) */}
              <text
                x="40%"
                y="35%"
                textAnchor="middle"
                dy=".3em"
                fill="black"
                fontWeight="bold"
                fontSize="28"
                fontFamily="system-ui, sans-serif"
              >
                Reach
              </text>
              <text
                x="35%"
                y="65%"
                textAnchor="middle"
                dy=".3em"
                fill="black"
                fontWeight="bold"
                fontSize="28"
                fontFamily="system-ui, sans-serif"
              >
                140M
              </text>
            </mask>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill="#E91E8C"
            mask="url(#knockout-mask-demo)"
            rx="16"
          />
        </svg>
        {/* </div> */}

        <div className="absolute top-50 left-77 z-[-1] bg-black w-[200px] h-[50px] text-white px-5 py-3 rounded-full font-medium transform rotate-[-20deg] shadow-lg hidden lg:block block flex space-x-2">
          <span className="text-sm flex items-center space-x-4">
            Spark ads created
            <svg
              fill="#e01b24"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              id="check-mark-circle-2"
              xmlns="http://www.w3.org/2000/svg"
              className="icon line"
            >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                <path
                  id="primary"
                  d="M20.94,11A8.26,8.26,0,0,1,21,12a9,9,0,1,1-9-9,8.83,8.83,0,0,1,4,1"
                  style={{
                    fill: "none",
                    stroke: "#ed333b",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 1.5,
                  }}
                />
                <polyline
                  id="primary-2"
                  points="21 5 12 14 8 10"
                  style={{
                    fill: "none",
                    stroke: "#ed333b",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 1.5,
                  }}
                />
              </g>
            </svg>
          </span>
        </div>
        <div className="absolute bottom-50 left-[-150px] z-[-1] flex justify-start p-4 bg-black/90 backdrop-blur-sm text-white py-2 rounded-2xl w-[200px] h-[100px]">
          <div className="flex flex-col items-center justify-center">
            <span className="block text-sm opacity-50">Engagement</span>
            <div className="flex items-center space-x-1 text-3xl font-bold gap-2">
              <ChartColumn size={30} />
              <h2 className="mt-1 ">40%</h2>
            </div>
          </div>
        </div>
        <div className="absolute bottom-32 left-80 bg-white border border-pink-600 border-2 z-[-1] text-gray-800 px-4 py-3 rounded-xl shadow-lg hidden lg:block transform rotate-20 text-center w-[180px] h-[170px]">
          <div className="text-lg font-semibold text-gray-800 mb-1">
            {" "}
            Channels
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Instagram className="w-6 h-6 text-pink-500" />
              <span className="text-lg">Instagram</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaFacebook className="w-6 h-6 text-blue-600" />
              <span className="text-lg">Facebook</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaYoutube className="w-6 h-6 text-red-600" />
              <span className="text-lg">YouTube</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMockup;
