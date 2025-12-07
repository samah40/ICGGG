import React from "react";

const HowItWorks = () => {
  const data = [
    {
      title: "Discover",
      description:
        "Find the perfect influencers with precision filters, verified insights and ROI calculator.",
    },
    {
      title: "Pay",
      description: "Pay and Secure your peyment till you get your service.",
    },
    {
      title: "Collaborate",
      description: "Contact, manage, and send offer seamlessly in one place",
    },
    {
      title: "Succeed",
      description: "Send you product and Watch the magic happen",
    },
  ];
  return (
    <section className="py-8 sm:py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
          How It works ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 group overflow-hidden rounded-2xl p-4 sm:p-6 md:p-8 relative hover:bg-gradient-to-br hover:from-[#FF057C] hover:via-[#F77839] hover:to-[#FFAE3A] transition-all duration-900 ease-in-out"
            >
              <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A]"></div>
              <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <h3 className="text-xl sm:text-2xl font-bold group-hover:text-white text-[#010101DE]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[#01010199] group-hover:text-white font-light text-sm sm:text-base md:text-lg lg:text-[22px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
