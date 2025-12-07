import React, { useState } from "react";
import {
  Shirt,
  CupSoda,
  Pizza,
  Sofa,
  Dumbbell,
  Sparkles,
  Umbrella,
  Leaf,
  HeartPulse,
  Camera,
  Plane,
  Smartphone,
  Code,
  ShoppingBag,
  Briefcase,
  Palette,
  GraduationCap,
  Clock,
  Activity,
  Home,
  Cookie,
} from "lucide-react";

import Sidebar from "./Sidebar";
import { useNavigate } from "react-router";
import ProgressBar from "../ProgressBar";
import { useBrandSetup } from "~/contexts/BrandSetupContext";

const niches = [
  { label: "Fashion", icon: <ShoppingBag /> },
  { label: "Clothes", icon: <Shirt /> },
  { label: "Drinks", icon: <CupSoda /> },
  { label: "Foods", icon: <Pizza /> },
  { label: "Furniture", icon: <Sofa /> },
  { label: "Sports & Fitness", icon: <Dumbbell /> },
  { label: "Magic", icon: <Sparkles /> },
  { label: "Accessories", icon: <Umbrella /> },
  { label: "Nature", icon: <Leaf /> },
  { label: "Psychological support", icon: <HeartPulse /> },
  { label: "Beauty", icon: <Palette /> },
  { label: "Architecture", icon: <Briefcase /> },
  { label: "Business", icon: <Activity /> },
  { label: "Medicine", icon: <HeartPulse /> },
  { label: "Ferniture", icon: <Home /> },
  { label: "Gaming", icon: <Activity /> },
  { label: "Photography", icon: <Camera /> },
  { label: "Travelling", icon: <Plane /> },
  { label: "Foods", icon: <Cookie /> },
  { label: "Digital products", icon: <Smartphone /> },
  { label: "Health & wellness", icon: <HeartPulse /> },
  { label: "Studying", icon: <GraduationCap /> },
  { label: "Time management", icon: <Clock /> },
  { label: "Application", icon: <Smartphone /> },
  { label: "Development", icon: <Code /> },
];

export default function BrandNiche() {
  const { updateFormData, formData } = useBrandSetup();
  const [selected, setSelected] = useState<string[]>(formData.brandNiche || []);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const handleSelected = (label: string) => {
    if (selected.includes(label)) {
      setSelected(selected.filter((item) => item != label));
    } else {
      setSelected([...selected, label]);
    }
  };
  const handleNext = () => {
    if (selected.length == 0) {
      setError("Please select your brand niche before proceeding.");
      return;
    }
    setError(null);
    // Update context with brand niche
    updateFormData({
      brandNiche: selected,
    });
    navigate("/nicheKeyword");
  };

  const handlePrevious = () => {
    // Save current selection before navigating back
    updateFormData({
      brandNiche: selected,
    });
    navigate("/contact");
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100 ">
      {/* Sidebar */}
      <Sidebar />

      <div className="flex-1 flex justify-center items-center p-4 ">
        <div className="flex flex-col items-center justify-center space-y-6 bg-white p-6 md:p-8 rounded-2xl shadow-md w-full max-w-5xl">
          <div className="w-full mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900 text-left">
              What Niche are you in?
            </h1>
            <ProgressBar currentStep={1} />
          </div>

          {/* Grid of niches */}
          <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full ">
            {niches.map((niche, index) => (
              <button
                key={index}
                onClick={() => handleSelected(niche.label)}
                className={`flex  w-full h-20 items-center justify-center gap-2 border rounded-lg py-4 px-4 md:px-2 transition-all duration-200 ${
                  selected.includes(niche.label)
                    ? "border-pink-500 bg-pink-100 text-pink-600"
                    : "border-gray-300 text-gray-900 hover:border-pink-400 hover:text-pink-600"
                }`}
              >
                {/* Icon with gradient */}
                <div className="text-2xl bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-transparent bg-clip-text">
                  {React.cloneElement(niche.icon, {
                    className: "w-8 h-8",
                    stroke: "url(#gradient)",
                    strokeWidth: 2,
                  })}
                  <svg width="0" height="0">
                    <defs>
                      <linearGradient
                        id="gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop stopColor="#FF057C" offset="10%" />
                        <stop stopColor="#F77839" offset="50%" />
                        <stop stopColor="#FFAE3A" offset="100%" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span className="text-sm font-medium text-center text-gray-900">
                  {niche.label}
                </span>
              </button>
            ))}
          </div>
          {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
          <div className="flex justify-between items-center w-full">
            <button
              type="button"
              onClick={handlePrevious}
              className="px-4 py-2 rounded-md font-semibold text-white bg-gray-300 hover:scale-105 transition-transform duration-300 text-sm md:text-base"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={handleNext}
              // disabled if selected is empty
              disabled={selected.length === 0}
              className={`px-4  py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base ${selected.length === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {selected.length === 0 ? "Select a niche" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
