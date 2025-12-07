import React from "react";
import { TrendingUp, Users } from "lucide-react";
import left from "~/components/images/left.png";
import right from "~/components/images/right.png";
import middle from "~/components/images/middle.png";

const WhyInfluencerMarketing = () => {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
          Why influencers Marketing ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch lg:items-end">
          {/* Audience Reach Card */}
          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
            <h3 className="text-xl sm:text-2xl font-bold text-center text-[#1C1C1E] mb-2 sm:mb-3">
              Audience reach
            </h3>
            <p className="text-[#01010199] text-sm sm:text-base md:text-lg lg:text-xl text-center font-light mb-6 sm:mb-8">
              Access a diverse pool of top Middle Eastern influencers across all
              niches.
            </p>

            <div className="relative mt-4 w-full">
              <img
                src={right}
                className="w-full relative object-cover block"
                alt=""
              />
              <div className="absolute -top-4 left-0 bg-gradient-to-r from-pink-600 to-orange-400 text-white text-sm font-semibold px-1.5 py-3 rounded-lg shadow-md flex items-center gap-1 z-10">
                <span className="text-base opacity-90">+2M</span>
                <TrendingUp />
              </div>
              <div className="absolute bottom-3 right-3 bg-gradient-to-r from-[#FF057C] to-[#FFAE3A] text-white font-bold px-3 py-2 rounded-xl transform -rotate-15 shadow-lg z-10">
                <div className="text-xs">Reach </div>
                <div className="text-lg leading-none">140M</div>
              </div>
            </div>
          </div>
          {/* Result in 24 Hours Card */}
          <div className="bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl p-4 sm:p-6 shadow-lg text-white">
            <h3 className="text-xl sm:text-2xl font-bold text-center text-white mb-2 sm:mb-3">
              Result in 24 Hours
            </h3>
            <p className="text-[#EFEFEF] text-sm sm:text-base md:text-lg lg:text-[22px] text-center font-light">
              Get your influencer campaign results faster than ever with
              insights delivered in just one day.
            </p>
            <img src={middle} alt="" className="w-full" />
          </div>

          {/* 4X than paid ads Card */}
          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
            <h3 className="text-xl sm:text-2xl font-bold text-center text-[#1C1C1E] mb-2 sm:mb-3">
              4X than paid ads
            </h3>
            <p className="text-[#01010199] text-sm sm:text-base md:text-lg lg:text-xl text-center font-light mb-6 sm:mb-8">
              Get more views, more reach, and more influence.
            </p>

            <div className="relative w-full">
              <img
                src={right}
                className="w-full relative object-cover block"
                alt=""
              />

              <div className="absolute -top-4 left-0 bg-gradient-to-r from-pink-600 to-orange-400 text-white text-sm font-semibold px-1.5 py-3 rounded-lg shadow-md flex items-center gap-1 z-10">
                <span className="text-xs opacity-90">
                  +2M USD <br /> In Sales
                </span>
                <TrendingUp />
              </div>

              <div className="absolute bottom-3 right-3 bg-gradient-to-r from-[#FF057C] to-[#FFAE3A] text-white font-bold px-3 py-2 rounded-xl transform rotate-15 shadow-lg z-10">
                <div className="text-xs">ROAs</div>
                <div className="text-lg leading-none">X16</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyInfluencerMarketing;
