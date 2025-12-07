import { useNavigate } from "react-router";
import Sidebar from "./Sidebar";
import { useState } from "react";
import ProgressBar from "../ProgressBar";
import { useBrandSetup } from "~/contexts/BrandSetupContext";

const aims = [
  {
    title: "Build Brand Awareness",
    paragraph:
      "Reach a larger audience by leveraging the influencer's follower base.",
  },
  {
    title: "Drive Engagement",
    paragraph:
      "Boost likes, comments, shares, and interactions on social media.",
  },
  {
    title: "Increase Brand Credibility",
    paragraph:
      "Build trust through endorsements by influencers who are seen as authentic and relatable.",
  },
  {
    title: "Boost Sales and Conversions",
    paragraph:
      "Influence purchase decisions directly through promotional posts or affiliate links.",
  },
  {
    title: "Generate Quality Leads",
    paragraph:
      "Attract potential customers with targeted campaigns that resonate with the influencer's audience.",
  },
  {
    title: "Grow Social Media Following",
    paragraph: "Increase the brand's follower count on social platforms.",
  },
];

export default function BrandAim() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useBrandSetup();
  const [selected, setSelected] = useState<string[]>(formData.brandAims || []);
  const [error, setError] = useState<string>("");
  function handleSelected(label: string) {
    if (selected.includes(label)) {
      setSelected(selected.filter((item) => item !== label));
    } else {
      setSelected([...selected, label]);
    }
  }
  function handleNext() {
    if (selected.length === 0) {
      setError("Please select at least one brand aim.");
      return;
    } else {
      setError("");
      // Update context with brand aims
      updateFormData({
        brandAims: selected,
      });
      navigate("/CampaignLocation");
    }
  }
  function handlePrevious() {
    // Save current selection before navigating back
    updateFormData({
      brandAims: selected,
    });
    navigate("/nicheKeyword");
  }
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="w-full md:w-3/4 flex justify-center items-center p-4">
        <div className="bg-white shadow-md rounded-xl p-6 md:p-8 w-full max-w-4xl space-y-6">
          <div className="w-full mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900 text-left">
              What is Brand aim from Campaign?
            </h1>

            {/* Progress bar */}
            <ProgressBar currentStep={3} />
          </div>

          {/* Grid of aims */}
          <div className="grid md:grid-cols-2 gap-5 text-sm">
            {aims.map((aim, i) => (
              <div
                key={i}
                onClick={() => handleSelected(aim.title)}
                className={`flex items-start gap-4 p-6 shadow-md rounded-xl cursor-pointer transition-all duration-200 ${
                  selected.includes(aim.title)
                    ? "border-2 border-pink-500 bg-pink-50 "
                    : "border border-gray-200 bg-white hover:border-pink-400"
                }`}
              >
                <div>
                  <h2 className="font-medium text-lg text-gray-900">
                    {aim.title}
                  </h2>
                  <p className="text-gray-700 text-sm font-normal">
                    {aim.paragraph}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {error && <div className="text-red-500">{error}</div>}
          <div className="flex mt-4 pt-4 justify-between items-center w-full">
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
              {selected.length === 0 ? "Select a aim" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
