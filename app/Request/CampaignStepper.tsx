import React from "react";

export const CampaignStepper = ({ activeStep }: { activeStep: number }) => {
  const steps = [
    { label: "contract Sent", step: 1 },
    { label: "product Shipping", step: 2 },
    { label: "Content Submission", step: 3 },
    { label: "Content Feedback", step: 4 },
    { label: "Review & Rating", step: 5 },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-2 md:p-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const status =
            step.step < activeStep
              ? "completed"
              : step.step === activeStep
                ? "current"
                : "pending";
          const number = status === "completed" ? "✓" : step.step;

          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center flex-1"
            >
              {/* Circle Badge */}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white mb-3 ${
                  status === "completed" || status === "current"
                    ? "bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A]"
                    : "bg-gray-300"
                }`}
              >
                {number}
              </div>

              {/* Label */}
              <p className="text-[7px] md:text-base flex items-center justify-center font-semibold text-gray-700 text-center">
                {step.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
