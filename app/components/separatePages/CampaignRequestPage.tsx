import React, { useState, useRef } from "react";
import { ChevronLeft, CloudUpload } from "lucide-react";
import { useNavigate } from "react-router";

// Define types for dropdown options
interface SelectOption {
  value: string;
  label: string;
}

const platforms: SelectOption[] = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "youtube", label: "YouTube" },
];

const contentTypes: SelectOption[] = [
  { value: "reel", label: "Reel" },
  { value: "post", label: "1x Post" },
  { value: "story", label: "Story" },
];

const quantities: SelectOption[] = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
];

const durations: SelectOption[] = [
  { value: "24h", label: "24h" },
  { value: "48h", label: "48h" },
  { value: "72h", label: "72h" },
];

const CampaignRequestPage: React.FC = () => {
  // State for form fields
  const [selectedPlatform, setSelectedPlatform] = useState<string>("instagram");
  const [selectedContentType, setSelectedContentType] =
    useState<string>("reel");
  const [selectedQuantity, setSelectedQuantity] = useState<string>("1");
  const [selectedDuration, setSelectedDuration] = useState<string>("24h");
  const [campaignDetails, setCampaignDetails] = useState<string>("");
  const [contractNotes, setContractNotes] = useState<string>("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setAttachedFiles((prevFiles) => [
        ...prevFiles,
        ...Array.from(event.target.files || []),
      ]);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer.files) {
      setAttachedFiles((prevFiles) => [
        ...prevFiles,
        ...Array.from(event.dataTransfer.files || []),
      ]);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleSubmit = () => {
    navigate("/checkout");
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen  bg-gray-100 font-sans">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center bg-white shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-500 hover:text-gray-700 mr-4"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center">
          <img
            src="/app/components/images/img.png"
            alt="Sarah"
            className="w-10 h-10 rounded-full mr-3"
          />
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Sarah</h1>
            <p className="text-sm text-gray-500">@saraayadsahry</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl md:pb-8 bg-white mx-auto text-gray-900 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Campaign Request Form */}
        <div className="lg:col-span-2 md:pb-8 px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Campaign Request
          </h2>
          <p className="text-gray-600 mb-8">
            Fill out the details below to send your collaboration request.
          </p>
          {/* inputs for campain name */}
          <div className="my-4">
            <label
              htmlFor="campaignName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Campaign Name
            </label>
            <input
              type="text"
              id="campaignName"
              name="campaignName"
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              placeholder="Enter campaign name"
            />
          </div>
          {/* Campaign Details */}
          <div className="mb-8">
            <label
              htmlFor="campaignDetails"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Campaign Details
            </label>
            <textarea
              id="campaignDetails"
              name="campaignDetails"
              rows={5}
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              placeholder="Include hashtags, guidelines, key messages, and any other notes..."
              value={campaignDetails}
              onChange={(e) => setCampaignDetails(e.target.value)}
            ></textarea>
          </div>

          {/* Attachments */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Attachments
            </label>
            <div
              className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-gray-400 transition-colors"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="space-y-1 text-center">
                <CloudUpload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <p className="font-medium text-pink-600 hover:text-pink-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-pink-500">
                    Upload a file
                  </p>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PNG, JPG, MP4, up to 10MB
                </p>
              </div>
              <input
                id="file-upload"
                name="file-upload"
                type="file"
                multiple
                className="sr-only"
                onChange={handleFileChange}
                ref={fileInputRef}
              />
            </div>
            {attachedFiles.length > 0 && (
              <div className="mt-4 text-sm text-gray-600">
                <p className="font-semibold">Attached Files:</p>
                <ul className="list-disc pl-5">
                  {attachedFiles.map((file, index) => (
                    <li key={index}>{file.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 md:grid-cols-3 gap-4">
            <div className="col-span-4">
              <label
                htmlFor="targetAudience"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Target Audience
              </label>
              <input
                type="text"
                id="targetAudience"
                name="targetAudience"
                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                placeholder="Target audience Ex: Fitness, Clothing, Food and Beverage"
              />
            </div>

            <div className="col-span-4 md:col-span-2 md:row-start-2">
              <label
                htmlFor="startDate"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Start Date
              </label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                placeholder="Enter start date"
              />
            </div>
            <div className="col-span-4 md:col-span-2 md:col-start-3">
              <label
                htmlFor="expectedReach"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Expected Reach
              </label>
              <input
                type="number"
                id="expectedReach"
                name="expectedReach"
                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                placeholder="Enter expected reach"
              />
            </div>
            <div className="col-span-4">
              <label
                htmlFor="engagementGoal"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Campaign Goal
              </label>
              <select
                name="campaignGoal"
                id="campaignGoal"
                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              >
                <option value="brandAwareness">Sales</option>
                <option value="engagement">Brand Awareness</option>
                <option value="conversions">Leads</option>
              </select>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 my-6">
            Content Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Platform */}
            <div>
              <label
                htmlFor="platform"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Platform
              </label>
              <div className="relative">
                <select
                  id="platform"
                  name="platform"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md shadow-sm appearance-none bg-white border"
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                >
                  {platforms.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Content type */}
            <div>
              <label
                htmlFor="contentType"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Content type
              </label>
              <div className="relative">
                <select
                  id="contentType"
                  name="contentType"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md shadow-sm appearance-none bg-white border"
                  value={selectedContentType}
                  onChange={(e) => setSelectedContentType(e.target.value)}
                >
                  {contentTypes.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label
                htmlFor="quantity"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Quantity
              </label>
              <div className="relative">
                <select
                  id="quantity"
                  name="quantity"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md shadow-sm appearance-none bg-white border"
                  value={selectedQuantity}
                  onChange={(e) => setSelectedQuantity(e.target.value)}
                >
                  {quantities.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Duration */}
            <div>
              <label
                htmlFor="duration"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Duration
              </label>
              <div className="relative">
                <select
                  id="duration"
                  name="duration"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md shadow-sm appearance-none bg-white border"
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                >
                  {durations.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Summary */}
        <div className="lg:col-span-1 px-8 ">
          {" "}
          {/* h-fit to prevent it from stretching */}
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium">Platform:</span>
              <span>Instagram</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium">Content:</span>
              <span>1 x Post</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium">Duration:</span>
              <span>7 days</span>
            </div>
            <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">
                Total Budget:
              </span>
              <span className="text-lg font-bold text-pink-600">$1,250</span>
            </div>
            <p className="text-xs text-gray-500 text-right">
              Auto-calculated based on selections.
            </p>
          </div>
          <div className="w-full ">
            <button
              onClick={handleSubmit}
              className="w-full px-12 py-3 my-4 cursor-pointer rounded-lg text-white font-semibold text-lg
                       bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
            >
              Send Request
            </button>
          </div>
        </div>
      </main>

      {/* Fixed Bottom Button */}
    </div>
  );
};

export default CampaignRequestPage;
