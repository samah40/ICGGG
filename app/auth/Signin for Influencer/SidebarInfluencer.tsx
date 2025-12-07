import { User, Info, Phone, Briefcase, ChevronLeft } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router";

export default function SidebarInfluencer() {
  const location = useLocation();

  const steps = [
    {
      path: "/AccountSetupInfluencer",
      label: "Account setup",
      icon: <User size={20} />,
    },
    {
      path: "/InfluencerInformation",
      label: "Influencer Information ",
      icon: <Info size={20} />,
    },
    {
      path: "/WorkingAccounts",
      label: "Working Accounts",
      icon: <Phone size={20} />,
    },
    {
      path: "/performanceNiche",
      label: "performance Niche",
      icon: <Briefcase size={20} />,
    },
  ];

  const currentIndex = steps.findIndex((s) => s.path === location.pathname);

  return (
    <div className="w-full md:w-1/4 main-bg-colors text-white flex flex-col px-4 py-4 md:px-10 md:py-8">
      {/* --- logo--- */}
      <Link to="/" className="flex items-center gap-3 mb-4 md:mb-10">
        <ChevronLeft className="text-white" />
        <h1 className="text-2xl md:text-5xl font-bold italic">
          Lo
          <span className="bg-gradient-to-br from-[#B0B3B84D] from-[30%] to-[#1C1C1E] to-[70%] bg-clip-text text-transparent">
            g
          </span>
          o
        </h1>
      </Link>

      {/* steps */}
      <div className="flex-1 flex flex-row md:flex-col justify-center gap-4 md:gap-8 overflow-x-auto md:overflow-x-visible text-center">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-center gap-2 md:gap-3"
          >
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                index <= currentIndex
                  ? "bg-white text-pink-600 border-white"
                  : "border-white/60 text-white/80"
              }`}
            >
              {step.icon}
            </div>
            <span
              className={`transition-all ${
                index <= currentIndex
                  ? "text-white font-semibold text-xl md:text-xl"
                  : "text-white/70 text-sm md:text-base"
              }`}
            >
              {step.label || "Label"}
            </span>
          </div>
        ))}
      </div>
      {/* <div className="w-[1px] h-8 bg-white/60 absolute top-80 left-15"></div>
      <div className="w-[1px] h-8 bg-white/60 absolute top-98 left-15"></div>
      <div className="w-[1px] h-8 bg-white/60 absolute bottom-58 left-15"></div> */}
    </div>
  );
}
