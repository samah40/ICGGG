import React from "react";
import Footer from "../separateComponents/Footer";
import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";

export default function TermsAndConditions() {
  const navigate = useNavigate();
  const sections = [
    {
      number: 1,
      title: "Terms and Conditions",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={35}
          height={35}
          viewBox="0 0 24 24"
        >
          <defs>
            <linearGradient id="myGradient" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FF057C" />
              <stop offset="50%" stopColor="#F77839" />
              <stop offset="100%" stopColor="#FFAE3A" />
            </linearGradient>
          </defs>
          <path
            fill="url(#myGradient)"
            fillRule="evenodd"
            d="M3 10.417c0-3.198 0-4.797.378-5.335c.377-.537 1.88-1.052 4.887-2.081l.573-.196C10.405 2.268 11.188 2 12 2s1.595.268 3.162.805l.573.196c3.007 1.029 4.51 1.544 4.887 2.081C21 5.62 21 7.22 21 10.417v1.574c0 5.638-4.239 8.375-6.899 9.536C13.38 21.842 13.02 22 12 22s-1.38-.158-2.101-.473C7.239 20.365 3 17.63 3 11.991zM14 9a2 2 0 1 1-4 0a2 2 0 0 1 4 0m-2 8c4 0 4-.895 4-2s-1.79-2-4-2s-4 .895-4 2s0 2 4 2"
            clipRule="evenodd"
          ></path>
        </svg>
      ),
      points: [
        "By using the platform, you agree to abide by these terms and conditions.",
        "You must be at least 18 years old to use the platform.",
        "You must provide accurate and complete information when creating your account.",
        "You must keep your account password confidential and not share it with anyone.",
        "You must not use the platform for any illegal activities.",
        "You must not use the platform to harass or abuse other users.",
        "You must not use the platform to distribute spam or unsolicited messages.",
        "You must not use the platform to distribute viruses or other harmful code.",
        "You must not use the platform to distribute pornographic or other harmful content.",
      ],
    },
    {
      number: 2,
      title: "Violations & Penalties",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={35}
          height={35}
          viewBox="0 0 24 24"
        >
          <defs>
            <linearGradient id="myGradient" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FF057C" />
              <stop offset="50%" stopColor="#F77839" />
              <stop offset="100%" stopColor="#FFAE3A" />
            </linearGradient>
          </defs>
          <path
            fill="url(#myGradient)"
            d="M2.725 21q-.275 0-.5-.137t-.35-.363t-.137-.488t.137-.512l9.25-16q.15-.25.388-.375T12 3t.488.125t.387.375l9.25 16q.15.25.138.513t-.138.487t-.35.363t-.5.137zm1.725-2h15.1L12 6zM12 18q.425 0 .713-.288T13 17t-.288-.712T12 16t-.712.288T11 17t.288.713T12 18m0-3q.425 0 .713-.288T13 14v-3q0-.425-.288-.712T12 10t-.712.288T11 11v3q0 .425.288.713T12 15m0-2.5"
          ></path>
        </svg>
      ),
      points: [
        "Failure to comply with these terms may result in account suspension or removal from the platform.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}

      <header className="bg-gradient-to-br  from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white py-12 text-center flex items-center justify-center flex-col">
        {/* back */}
        <button onClick={() => navigate(-1)} className="text-white">
          <div className="flex w-1/2 cursor-pointer justify-between items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={50}
              height={50}
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="m12 1l8.217 1.826a1 1 0 0 1 .783.976v9.987a6 6 0 0 1-2.672 4.992L12 23l-6.328-4.219A6 6 0 0 1 3 13.79V3.802a1 1 0 0 1 .783-.976zm4.452 7.222l-4.95 4.949l-2.828-2.828l-1.414 1.414L11.503 16l6.364-6.364z"
              ></path>
            </svg>
          </div>
        </button>
        <h1 className="text-3xl md:text-[40px] font-semibold ">
          Terms and Conditions
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-2xl font-medium ">
          Our comprehensive terms and conditions ensure a fair, transparent, and
          professional collaboration environment for all platform users.
        </p>
      </header>

      {/* Sections */}
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0 space-y-8">
        {sections.map((section) => (
          <div key={section.number} className="flex items-start space-x-3">
            <div className="text-3xl">{section.icon}</div>
            <div>
              <h2 className="text-2xl text-[#010101DE] font-medium  mb-2 ">
                {section.number}. {section.title}
              </h2>
              <ul className="space-y-2   ">
                {section.points.map((point, idx) => (
                  <li key={idx} className="flex items-center ">
                    <span className="w-2.5 h-2.5 flex-shrink-0 rounded-full bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] mr-2"></span>

                    <span className="leading-relaxed text-base text-[#01010199] ">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
