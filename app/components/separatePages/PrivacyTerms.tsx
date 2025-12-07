import React from "react";
import Footer from "../separateComponents/Footer";

export default function PrivacyTerms() {
  const sections = [
    {
      number: 1,
      title: "Personal Identity",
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
        "Influencers may use a different display name on the platform than their social media handle.",
        "All personal data is kept private and only shared with brands during an active contract.",
      ],
    },
    {
      number: 2,
      title: "Content Standards",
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
            d="M12.908 1.581a1 1 0 0 0-1.816 0l-2.87 6.22l-6.801.807a1 1 0 0 0-.562 1.727l5.03 4.65l-1.335 6.72a1 1 0 0 0 1.469 1.067L12 19.426l5.977 3.346a1 1 0 0 0 1.47-1.068l-1.335-6.718l5.029-4.651a1 1 0 0 0-.562-1.727L15.777 7.8z"
            clipRule="evenodd"
          ></path>
        </svg>
      ),
      points: [
        "All uploaded content (videos, images, or posts) must be respectful, modest, and aligned with brand values.",
        "Content should focus on delivering real value and maintaining a professional brand image.",
      ],
    },
    {
      number: 3,
      title: "Campaign Guidelines",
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
            d="M12 8H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4h3l5 4V4zm3 7.6L13 14H4v-4h9l2-1.6zm6.5-3.6c0 1.71-.96 3.26-2.5 4V8c1.53.75 2.5 2.3 2.5 4"
          ></path>
        </svg>
      ),
      points: [
        "A minimum one-week gap must be maintained between promoting products from competing brands.",
        "Influencers must disclose sponsored content clearly and transparently.",
      ],
    },
    {
      number: 4,
      title: "Offer Management",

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
            d="M6.26 21.388H6c-.943 0-1.414 0-1.707-.293C4 20.804 4 20.332 4 19.389v-1.112c0-.518 0-.777.133-1.009s.334-.348.736-.582c2.646-1.539 6.403-2.405 8.91-.91q.253.151.45.368a1.49 1.49 0 0 1-.126 2.134a1 1 0 0 1-.427.24q.18-.021.345-.047c.911-.145 1.676-.633 2.376-1.162l1.808-1.365a1.89 1.89 0 0 1 2.22 0c.573.433.749 1.146.386 1.728c-.423.678-1.019 1.545-1.591 2.075s-1.426 1.004-2.122 1.34c-.772.373-1.624.587-2.491.728c-1.758.284-3.59.24-5.33-.118a15 15 0 0 0-3.017-.308m.326-18.803c-.367.367-.504.873-.555 1.664A2.25 2.25 0 0 0 8.25 2.03c-.79.052-1.297.189-1.664.556m10.828 0c-.367-.367-.873-.504-1.664-.555a2.25 2.25 0 0 0 2.22 2.219c-.052-.79-.189-1.297-.556-1.664m0 6.828c-.367.367-.873.504-1.664.555a2.25 2.25 0 0 1 2.22-2.219c-.052.79-.189 1.297-.556 1.664m-10.828 0c.367.367.873.504 1.664.555A2.25 2.25 0 0 0 6.03 7.75c.052.79.189 1.297.556 1.664"
          ></path>
          <path
            fill="url(#myGradient)"
            fillRule="evenodd"
            d="M6 5.75A3.75 3.75 0 0 0 9.75 2h4.5A3.75 3.75 0 0 0 18 5.75v.5A3.75 3.75 0 0 0 14.25 10h-4.5A3.75 3.75 0 0 0 6 6.25zM12 7a1 1 0 1 0 0-2a1 1 0 0 0 0 2"
            clipRule="evenodd"
          ></path>
        </svg>
      ),
      points: [
        "If an influencer rejects a brand's offer, a clear reason must be provided.",
        "Brands are expected to respect the influencer's decision.",
      ],
    },
    {
      number: 6,
      title: "Fair Collaboration",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={35}
          height={35}
          viewBox="0 0 640 512"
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
            d="M528 448H352V153.25c20.42-8.94 36.1-26.22 43.38-47.47l132-44.26c8.38-2.81 12.89-11.88 10.08-20.26l-10.17-30.34C524.48 2.54 515.41-1.97 507.03.84L389.11 40.37C375.3 16.36 349.69 0 320 0c-44.18 0-80 35.82-80 80c0 3.43.59 6.71 1.01 10.03l-128.39 43.05c-8.38 2.81-12.89 11.88-10.08 20.26l10.17 30.34c2.81 8.38 11.88 12.89 20.26 10.08l142.05-47.63c4.07 2.77 8.43 5.12 12.99 7.12V496c0 8.84 7.16 16 16 16h224c8.84 0 16-7.16 16-16v-32c-.01-8.84-7.17-16-16.01-16m111.98-144c0-16.18 1.34-8.73-85.05-181.51c-17.65-35.29-68.19-35.36-85.87 0c-87.12 174.26-85.04 165.84-85.04 181.51H384c0 44.18 57.31 80 128 80s128-35.82 128-80zM440 288l72-144l72 144zm-269.07-37.51c-17.65-35.29-68.19-35.36-85.87 0C-2.06 424.75.02 416.33.02 432H0c0 44.18 57.31 80 128 80s128-35.82 128-80h-.02c0-16.18 1.34-8.73-85.05-181.51M56 416l72-144l72 144z"
          ></path>
        </svg>
      ),
      points: [
        "Both brands and influencers must honor deadlines and agreed deliverables.",
        "Payment will be processed only after successful content approval.",
      ],
    },
    {
      number: 7,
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
      <header className="bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white py-12 text-center flex items-center justify-center flex-col">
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
        <h1 className="text-3xl md:text-[40px] font-semibold ">
          Privacy & Terms
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-2xl font-medium ">
          Our comprehensive guidelines ensure a fair, transparent, and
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
