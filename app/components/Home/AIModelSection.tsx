import React from "react";
import { TrendingUp, Users, Star, Zap, Search } from "lucide-react";
import success from "~/components/images/Control your success.png";
import Selection from "~/components/images/Trusted Selection.png";

const AIModelSection = () => {
  return (
    <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
          How our AI model will give you an edge
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Control your success card */}

          <div className="bg-white rounded-xl group text-black  hover:bg-gradient-to-br hover:from-[#FF057C] hover:via-[#F77839] hover:to-[#FFAE3A] transition-all duration-300 ease-in-out  shadow-lg overflow-hidden">
            <div className="p-4 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#010101DE] group-hover:text-white mb-3 sm:mb-4">
                Control your success
              </h3>
              <p className="text-[#01010199] font-medium text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl group-hover:text-white">
                Our analytics gives you real insights into the expected outcomes
              </p>
            </div>
            <img
              src={success}
              alt="Control your success"
              width={800}
              height={400}
              className="object-cover w-full mt-4 rounded-xl"
            />
          </div>

          {/* Trusted Selection card */}
          <div className="bg-white group rounded-xl text-black  hover:bg-gradient-to-br hover:from-[#FF057C] hover:via-[#F77839] hover:to-[#FFAE3A] transition-all duration-300 ease-in-out  shadow-lg overflow-hidden">
            <div className="p-4 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#010101DE] group-hover:text-white mb-3 sm:mb-4">
                Trusted Selection
              </h3>
              <p className="text-[#01010199] font-medium text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl group-hover:text-white">
                Ranking our influencers based on top performance and engagement
                rate.
              </p>
            </div>
            <img
              src={Selection}
              alt="Trusted Selection"
              width={800}
              height={400}
              className="object-cover w-full mt-4 rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIModelSection;
