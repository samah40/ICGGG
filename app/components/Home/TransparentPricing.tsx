import React from "react";
import price from "~/components/images/price.png";
import hiddenPrice from "~/components/images/hiddenprice.png";
const TransparentPricing = () => {
  const data = [
    {
      id: 1,
      title: "Engagement Rate",
    },
    {
      id: 2,
      title: "Followers number",
    },
    {
      id: 3,
      title: "Market Region",
    },
    {
      id: 4,
      title: "Product Type",
    },
  ];
  return (
    <section className="py-22 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 items-center">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#1C1C1E] mb-4 sm:mb-6">
              Transparent Pricing. Nothing to Hide
            </h2>
            <p className="text-[#01010199] mb-6 sm:mb-8 font-light text-base sm:text-lg md:text-xl lg:text-2xl">
              Know exactly what you pay _no hidden costs,no surprise, just clear
              and fair deals for both brands and influencers.
            </p>
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-[#01010199]">
                Cost Calculated based on
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {data.map((item) => (
                  <div className="flex items-center space-x-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={30}
                      height={30}
                      viewBox="0 0 24 24"
                    >
                      <defs>
                        <linearGradient
                          id="myGradient"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#FF057C" />
                          <stop offset="50%" stopColor="#F77839" />
                          <stop offset="100%" stopColor="#FFAE3A" />
                        </linearGradient>
                      </defs>

                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="url(#myGradient)"
                        strokeWidth="2"
                        fill="white"
                      />

                      <path
                        fill="url(#myGradient)"
                        d="m10.562 15.908 6.396-6.396-.708-.708-5.688 5.688-2.85-2.85-.708.708z"
                      />
                    </svg>

                    <span className="text-base sm:text-xl md:text-2xl lg:text-3xl font-medium text-[#01010199]">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-8 lg:mt-0">
            <div className="bg-gradient-to-br from-pink-200 to-orange-200 rounded-3xl px-4 sm:px-6 md:px-8 pl-6 sm:pl-8 md:pl-12 shadow-xl">
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center relative">
                  <img src={price} alt="Transparent Pricing" />
                  <div className="absolute top-35">
                    <img src={hiddenPrice} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparentPricing;
