import { useEffect, useState } from "react";
import {
  Search,
  Instagram,
  TrendingUp,
  Camera,
  ArrowUpRight,
} from "lucide-react";
import { FaFacebook, FaSnapchatGhost, FaTiktok } from "react-icons/fa";
import MobileMockup from "./MobileMockup";

const HeroSection = () => {
  const words = ["Influencer", "Brand", "UserName"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section
      className="text-white py-16 md:py-20"
      style={{
        background:
          "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
      }}
    >
      <div className="max-w-[1600px] mx-auto xl:my-22 mt-20 px-4 sm:px-6 3xl:px-0">
        <div className="grid gap-10 md:gap-12 lg:gap-0 lg:grid-cols-4 relative items-center">
          <div className="lg:col-span-3 px-2 sm:px-4 md:px-6  lg:px-2">
            {/* Heading */}
            <h1 className="text-[28px] sm:text-[32px] md:text-[34px] lg:text-4xl max-w-2xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl font-bold mb-3 lg:mb-2 leading-relaxed lg:leading-wider">
              First platform Connecting brands and influencers Through&nbsp;
              <a
                href="#"
                className="group inline-block transition-transform duration-300 hover:translate-x-2"
              >
                <span className="inline-flex items-center gap-2  underline underline-offset-8">
                  transparent pricing
                  <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-white opacity-0 translate-x-[-3px] sm:translate-x-[-5px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </span>
              </a>
            </h1>

            {/* Paragraph */}
            <p className="text-base sm:text-lg md:text-xl lg:text-[30px] mb-8 max-w-2xl md:max-w-3xl lg:max-w-4xl opacity-70 font-normal leading-relaxed lg:leading-tight">
              No hidden costs, no surprises — just genuine collaborations
              powered by transparency.
            </p>

            {/* Search Bar */}
            <div className="relative mb-6 w-full sm:w-[420px] md:w-[520px] lg:w-3xl">
              <div className="flex items-center bg-white rounded-full px-3 sm:px-4 md:px-5 lg:px-4 text-gray-700 w-full h-[48px] sm:h-[56px] md:h-[60px] lg:h-[61px] border border-gray-200 shadow-sm">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 mr-2 sm:mr-3" />
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="text-gray-400 text-sm sm:text-base md:text-lg lg:text-base">
                    Search /
                  </span>
                  <span
                    key={words[index]}
                    className="block text-black font-medium text-lg sm:text-xl md:text-[22px] lg:text-2xl animate-slide"
                  >
                    {words[index]}
                  </span>
                </div>
                <input
                  type="text"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                />
              </div>
            </div>

            {/* Social Media Tags */}
            <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
              <div className="bg-transparent border-white border backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-2 md:px-3 md:py-2.5 lg:px-2.5 lg:py-2 rounded-xl text-[11px] sm:text-sm md:text-base lg:text-base font-medium flex items-center space-x-1 sm:space-x-2 whitespace-nowrap">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Most Viewed</span>
              </div>
              <div className="bg-transparent border-white border backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-2 md:px-3 md:py-2.5 lg:px-2.5 lg:py-2 rounded-xl text-[11px] sm:text-sm md:text-base lg:text-base font-medium flex items-center space-x-1 sm:space-x-2 whitespace-nowrap">
                <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>UGC</span>
              </div>
              <div className="bg-transparent border-white border backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-2 md:px-3 md:py-2.5 lg:px-2.5 lg:py-2 rounded-xl text-[11px] sm:text-sm md:text-base lg:text-base font-medium flex items-center space-x-1 sm:space-x-2 whitespace-nowrap">
                <FaFacebook className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Facebook</span>
              </div>
              <div className="bg-transparent border-white border backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-2 md:px-3 md:py-2.5 lg:px-2.5 lg:py-2 rounded-xl text-[11px] sm:text-sm md:text-base lg:text-base font-medium flex items-center space-x-1 sm:space-x-2 whitespace-nowrap">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Instagram</span>
              </div>
              <div className="bg-transparent border-white border backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-2 md:px-3 md:py-2.5 lg:px-2.5 lg:py-2 rounded-xl text-[11px] sm:text-sm md:text-base lg:text-base font-medium flex items-center space-x-1 sm:space-x-2 whitespace-nowrap">
                <FaSnapchatGhost className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Snapchat</span>
              </div>
              <div className="bg-transparent border-white border backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-2 md:px-3 md:py-2.5 lg:px-2.5 lg:py-2 rounded-xl text-[11px] sm:text-sm md:text-base lg:text-base font-medium flex items-center space-x-1 sm:space-x-2 whitespace-nowrap">
                <FaTiktok className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>TIKTOK</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <button className="relative overflow-hidden bg-white px-4 py-3 sm:px-5 md:px-6 rounded-xl font-bold hover:shadow-lg transition-all hover:bg-white/20 w-full sm:w-auto">
                <span className="bg-gradient-to-tl from-[#FF057C] via-[#FF057C] to-[#FFAE3A] bg-clip-text text-transparent text-base sm:text-lg md:text-xl lg:text-2xl hover:text-white">
                  I’m an influencer →
                </span>
              </button>
              <button className="relative overflow-hidden bg-white px-4 py-3 sm:px-5 md:px-6 rounded-xl font-bold hover:shadow-lg transition-all hover:bg-white/20 w-full sm:w-auto">
                <span className="bg-gradient-to-tl from-[#FF057C] via-[#FF057C] to-[#FFAE3A] bg-clip-text text-transparent text-base sm:text-lg md:text-xl lg:text-2xl hover:text-white">
                  I’m a Brand →
                </span>
              </button>
            </div>
          </div>

          <div className="absolute top-10 right-0 z-1 hidden 2xl:block">
            {/* <img src={Polygon} alt="" /> */}
            <svg
              width="727"
              height="556"
              viewBox="0 0 627 556"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M116.052 96.0559C189.368 -9.81197 336.862 -31.7529 437.819 48.1904L542.156 130.81C695.224 252.017 629.652 497.481 436.531 526.209L256.423 553.002C63.3019 581.73 -70.8785 365.981 40.2813 205.468L116.052 96.0559Z"
                fill="white"
              />
            </svg>
          </div>

          {/* Mobile Mockup */}
          <MobileMockup />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
