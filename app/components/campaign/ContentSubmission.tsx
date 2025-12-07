import React, { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import img from "~/components/images/img.png";
import { useCampaign } from "~/contexts/CampaignContext";

export const ContentSubmission = ({
  onContentUploaded,
}: {
  onContentUploaded: () => void;
}) => {
  const { submittedContent, saveSubmittedContent } = useCampaign();

  // Local state for files selected but not yet "uploaded"
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);

  interface UploadedFile {
    id: string;
    name: string;
    date: string;
    status: "in-review" | "rejected" | "approved";
  }

  interface Comment {
    id: string;
    author: string;
    role: string;
    time: string;
    content: string;
    relatedFile: string;
  }
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "in-review":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "approved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "in-review":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
          >
            <g fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx={12} cy={12} r={10}></circle>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4l2.5 2.5"
              ></path>
            </g>
          </svg>
        );
      case "rejected":
        return "❌";
      case "approved":
        return "✅";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "in-review":
        return "In Review";
      case "rejected":
        return "Rejected";
      case "approved":
        return "Approved";
      default:
        return status;
    }
  };
  // ... (Your helper functions: getStatusBadgeColor, getStatusIcon, etc.) ...

  const handleFileDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      setPendingFiles((prev) => [
        ...prev,
        ...Array.from(e.dataTransfer.files || []),
      ]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPendingFiles((prev) => [...prev, ...Array.from(e.target.files || [])]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
  };

  const removePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // This function "submits" the pending files to the context and moves to the next step
  const handleUploadClick = () => {
    saveSubmittedContent([...submittedContent, ...pendingFiles]);
    setPendingFiles([]); // Clear pending files
    onContentUploaded(); // Move to next main step
  };

  return (
    <div className="space-y-8">
      {/* Upload Content Section */}
      <div className="bg-white space-y-4 rounded-lg border border-gray-200 p-8 ">
        <h2 className="text-[22px] font-semibold text-[#1F2937] mb-8">
          Upload Content
        </h2>
        <div className="flex gap-8 flex-col md:flex-row">
          <input
            type="file"
            id="file-upload"
            multiple
            className="hidden"
            onChange={handleFileChange}
          />
          <label
            htmlFor="file-upload"
            onDrop={handleFileDrop}
            onDragOver={handleDragOver}
            className="flex-1 border-2 border-dashed border-gray-300 rounded-lg md:p-12 p-7 flex flex-col items-center justify-center text-center cursor-pointer"
          >
            <svg
              className="text-[#01010199] mb-2"
              xmlns="http://www.w3.org/2000/svg"
              width={48}
              height={48}
              viewBox="0 0 32 32"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 22c-9 1-8-10 0-9C6 2 23 2 22 10c10-3 10 13 1 12m-12-4l5-4l5 4m-5-4v15"
              ></path>
            </svg>
            <div className="flex  items-center justify-center gap-1">
              <span className=" font-semibold bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-transparent bg-clip-text">
                Upload a file
              </span>
              <p className="text-[#4B5563] text-base font-semibold ">
                {" "}
                or drag and drop
              </p>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              MP4, MOV, JPG, PNG (Max 100MB)
            </p>
          </label>

          {/* Right - Progress Tracker & Guidelines */}
          <div className="flex-1 space-y-6">
            {/* Progress Tracker */}
            <div className="bg-white border-[#B0B3B84D] border-1 rounded-lg p-6">
              <h3 className="font-semibold text-lg  text-[#111827] mb-4">
                Progress Tracker
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-[#1C1C1E]">
                      Submission Progress
                    </span>
                    <span className="text-xs text-[#01010199]">
                      2 of 3 approved
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: "66%" }}
                    />
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between p-4 rounded-xl bg-[#FAFAF9] mb-3">
                    <span className="text-xs text-[#01010199]">Due Date</span>
                    <span className="text-xs font-semibold text-[#1C1C1E]">
                      March 25, 2024
                    </span>
                  </div>
                  <div className="flex justify-between p-4 rounded-xl bg-[#FAFAF9]">
                    <span className="text-xs text-[#01010199]">
                      Days Remaining
                    </span>
                    <span className="text-xs font-semibold text-[#1C1C1E]">
                      8 days
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Submission Guidelines */}
            <div className="bg-white border-[#B0B3B84D] border-1 rounded-lg p-6">
              <h3 className="font-semibold text-lg  text-[#1C1C1E] mb-4">
                Submission Guidelines
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-base text-[#1C1C1E] mb-2">
                    Required Content
                  </p>
                  <ul className="text-[#01010199] space-y-1 text-sm font-normal">
                    <li>• 1 Instagram Feed Post (1080x1080)</li>
                    <li>• 1 Instagram Story (1080x1920)</li>
                    <li>• 1 Instagram Reel (1080x1920)</li>
                    <li>• 1 TikTok Video (1080x1920)</li>
                  </ul>
                </div>

                <div>
                  <p className="font-medium text-base text-[#1C1C1E] mb-2">
                    File Requirements
                  </p>
                  <ul className="text-[#01010199] space-y-1 text-sm font-normal">
                    <li>• Images: JPG, PNG (Max 10MB)</li>
                    <li>• Videos: MP4, MOV (Max 100MB)</li>
                    <li>• High resolution preferred</li>
                  </ul>
                </div>

                <div>
                  <p className="font-medium text-base text-[#1C1C1E] mb-2">
                    Content Guidelines
                  </p>
                  <ul className="text-[#01010199] space-y-1 text-sm font-normal">
                    <li>• Include #NikeSummer hashtag</li>
                    <li>• Tag @nike in all posts</li>
                    <li>• Show product in natural lighting</li>
                    <li>• Include lifestyle elements</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* --- List of files to be uploaded --- */}
        {pendingFiles.length > 0 && (
          <div className="space-y-2 mt-4">
            <h3 className="font-semibold">Files to Upload:</h3>
            {pendingFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
              >
                <span className="text-sm text-gray-700 truncate">
                  {file.name}
                </span>
                <button
                  onClick={() => removePendingFile(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={handleUploadClick}
          disabled={pendingFiles.length === 0}
          className="bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white font-semibold text-sm rounded-xl px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Upload Content
        </button>
      </div>

      {/* Uploaded Files Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className=" font-medium text-[#1C1C1E] text-lg mb-6">
          Uploaded Files
        </h2>
        <div className="space-y-4">
          {submittedContent.length > 0 ? (
            submittedContent.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="flex items-center gap-4 flex-1">
                  <img src={img} alt="preview" />{" "}
                  {/* Use file preview if possible */}
                  <div>
                    <p className="font-medium text-xs text-[#1C1C1E]">
                      {file.name}
                    </p>
                    <p className="text-xs text-[#01010199]">
                      Uploaded on {new Date().toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${getStatusBadgeColor(
                      "in-review",
                    )}`}
                  >
                    {getStatusIcon("in-review")} {getStatusLabel("in-review")}
                  </span>
                  <button className="p-2 hover:bg-gray-200 rounded-xl transition">
                    <Eye className="w-7 h-7 text-gray-600" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">
              No content has been submitted yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
