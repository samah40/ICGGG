import { Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import { useNavigate } from "react-router";
import { useState } from "react";

import ProgressBar from "../ProgressBar";
import Checkbox from "~/components/separateComponents/Checkbox";
import Modal from "~/components/separateComponents/Modal";
import { useBrandSetup } from "~/contexts/BrandSetupContext";

export default function NicheKeyword() {
  const navigate = useNavigate();
  const { updateFormData, formData } = useBrandSetup();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newKeyword, setNewKeyword] = useState("");
  const [keywords, setKeywords] = useState([
    "Restaurants",
    "Cafes",
    "Groceries",
    "Fine Dining",
    "Food Trucks",
    "Health Drinks",
    "Recipes",
    "development",
    "design",
    "marketing",
    "seo",
    "social media",
    "email marketing",
    "content creation",
    "copywriting",
    "editing",
    "video editing",
    "Other",
  ]);

  const [selectedKeywords, setSelectedKeywords] = useState<string[]>(
    formData.brandKeywords || [],
  );
  const [error, setError] = useState<string>("");

  const toggleKeywords = (word: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(word) ? prev.filter((l) => l !== word) : [...prev, word],
    );
  };
  const handleNext = () => {
    if (selectedKeywords.length === 0) {
      setError("Please select at least one keyword.");
    } else {
      setError("");
      // Update context with brand keywords
      updateFormData({
        brandKeywords: selectedKeywords,
      });
      navigate("/BrandAim");
    }
  };
  const handlePrevious = () => {
    // Save current selection before navigating back
    updateFormData({
      brandKeywords: selectedKeywords,
    });
    navigate("/niche");
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim() !== "") {
      setKeywords([...keywords, newKeyword.trim()]);
      setSelectedKeywords([...selectedKeywords, newKeyword.trim()]);
      setNewKeyword("");
      setIsModalOpen(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />

      <div className="w-3/4 bg-gray-100 m-auto md:mx-auto my-8 md:my-0 flex justify-center items-center">
        <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-4xl">
          <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-left text-gray-900">
            Choose keyword which matches your niche
          </h1>

          {/* Progress Bar */}
          <ProgressBar currentStep={2} />
          {/* add keyword */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 my-4   py-2 rounded-md font-semibold text-white bg-gray-400 hover:scale-105 transition-transform duration-300 text-sm md:text-base flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Keyword
          </button>

          {/* Checkboxes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-sm text-gray-900 mt-6">
            {keywords.map((word, i) => (
              // configure this checkbox to include keywords items
              <Checkbox
                key={word}
                checked={selectedKeywords.includes(word)}
                onChange={() => toggleKeywords(word)}
                label={word}
              />
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
          )}
          {error && (
            <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
          )}

          {/* Next Button */}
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
              disabled={selectedKeywords.length === 0}
              className={`px-4  py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base ${selectedKeywords.length === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {selectedKeywords.length === 0 ? "Select a keywords" : "Next"}
            </button>
          </div>
        </div>
      </div>

      {/* Add Keyword Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setNewKeyword("");
        }}
        title="Add Custom Keyword"
      >
        <div className="space-y-4">
          <div>
            <label
              htmlFor="keyword"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Keyword Name
            </label>
            <input
              type="text"
              id="keyword"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleAddKeyword();
                }
              }}
              placeholder="Enter keyword name"
              className="w-full px-3 text-black py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setNewKeyword("");
              }}
              className="px-4 py-2 rounded-md font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 text-sm md:text-base"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddKeyword}
              disabled={newKeyword.trim() === ""}
              className={`px-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm sm:text-base md:text-base ${
                newKeyword.trim() === "" ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Add Keyword
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
