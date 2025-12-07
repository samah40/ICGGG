import React from "react";
import { BarChart } from "lucide-react";

import topInfluencer from "~/components/images/topinfluencer.png";
const influencers = [
  {
    id: 1,
    username: "Username1",
    rating: 4.5,
    engagement: 4.7,
    category: ["Cosmetics", "Fashion"],
    img: topInfluencer,
  },
  {
    id: 2,
    username: "Username2",
    rating: 4.5,
    engagement: 4.7,
    category: ["Cosmetics", "Fashion"],
    img: topInfluencer,
  },
  {
    id: 3,
    username: "Username3",
    rating: 4.5,
    engagement: 4.7,
    category: ["Cosmetics", "Fashion"],
    img: topInfluencer,
  },
  {
    id: 4,
    username: "Username4",
    rating: 4.5,
    engagement: 4.7,
    category: ["Cosmetics", "Fashion"],
    img: topInfluencer,
  },
  {
    id: 5,
    username: "Username5",
    rating: 4.5,
    engagement: 4.7,
    category: ["Cosmetics", "Fashion"],
    img: topInfluencer,
  },
];

const InfluencerCard = ({ inf }: { inf: (typeof influencers)[0] }) => (
  <div className="flex-shrink-0 h-48 w-32 md:w-72 lg:h-112 mx-2">
    <div className="bg-white rounded-xl overflow-hidden shadow-lg h-auto relative">
      <img
        src={inf.img}
        alt={inf.username}
        className="w-full h-48 lg:h-96 lg:h-112 object-cover"
      />
      <div className="pb-4 px-4 hidden md:block pt-1 bg-black/20 w-full absolute bottom-0 left-0">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white/80">
            {inf.username}
          </h3>
          <div className="underline text-white/80 cursor-pointer">view</div>
        </div>
        <div className="flex justify-between flex-col gap-1 mt-2">
          <span className="text-white/80">⭐ {inf.rating}</span>
          <span className="text-orange-400 flex items-center gap-1">
            <BarChart size={32} />
            {inf.engagement}%
          </span>
        </div>
        <div className="flex gap-2 mt-2">
          {inf.category.map((cat: string, i: number) => (
            <div
              key={i}
              className="flex items-center gap-1 bg-transparent px-2 py-1 rounded border border-white"
            >
              {cat === "Fashion" && (
                <svg
                  className="text-white/80"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="m2.08 17.953l-.717-.217zm19.84 0l.717-.217zM2.734 19.829l.385-.643zm18.53 0l-.385-.643zM10.744 5.598a.75.75 0 0 0-1.488-.196zM7.148 21.402a.75.75 0 1 0 1.487.196zm7.596-16a.75.75 0 0 0-1.488.196zm.62 16.196a.75.75 0 0 0 1.488-.196zM7.893 2.75h8.216v-1.5H7.892zM17.412 4v1.5h1.5V4zm.75.75H5.838v1.5h12.324zM6.588 5.5V4h-1.5v1.5zm9.52-2.75c.505 0 .81.002 1.03.03a.8.8 0 0 1 .198.048l.002.002l1.047-1.074c-.314-.306-.693-.416-1.052-.463c-.34-.045-.761-.043-1.225-.043zM18.912 4c0-.45.002-.864-.044-1.2c-.05-.36-.167-.736-.483-1.044L17.338 2.83h.001l.001.003l.005.01a.7.7 0 0 1 .037.162c.029.21.03.502.03.995zM7.892 1.25c-.464 0-.885-.002-1.225.043c-.359.047-.738.157-1.052.463L6.662 2.83l.002-.002l.018-.008a.8.8 0 0 1 .18-.04c.22-.028.525-.03 1.03-.03zM6.588 4c0-.493.001-.786.03-.995a.7.7 0 0 1 .043-.174L5.616 1.755c-.316.308-.433.685-.483 1.044c-.046.336-.044.75-.044 1.2zM5.12 5.283L1.363 17.736l1.436.433L6.556 5.717zm17.517 12.453L18.881 5.283l-1.437.434l3.757 12.453zM2.35 20.472c1.532.92 4.648 2.278 9.651 2.278v-1.5c-4.717 0-7.567-1.276-8.88-2.064zM12 22.75c5.003 0 8.119-1.358 9.651-2.278l-.771-1.286c-1.313.788-4.163 2.064-8.88 2.064zm9.201-4.58c.136.45-.017.833-.321 1.016l.771 1.286c1-.6 1.282-1.755.986-2.736zm-19.838-.434c-.296.982-.014 2.136.986 2.736l.771-1.286c-.304-.183-.457-.566-.321-1.017zM9.256 5.402l-2.108 16l1.487.196l2.109-16zm4 .196l2.109 16l1.487-.196l-2.108-16z"
                  ></path>
                </svg>
              )}
              {cat === "Cosmetics" && (
                <svg
                  className="text-white/80"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    d="M7.75 5.618a1.75 1.75 0 0 0-2.533-1.565l-2 1a1.75 1.75 0 0 0-.967 1.565v3.632H2a.75.75 0 0 0-.75.75v6a3.75 3.75 0 1 0 7.5 0v-6a.75.75 0 0 0-.75-.75h-.25zm-5 6.132h4.5V17a2.25 2.25 0 1 1-4.5 0zm3.5-1.5V5.618a.25.25 0 0 0-.362-.224l-2 1a.25.25 0 0 0-.138.224v3.632zm10.25-6a6.25 6.25 0 0 0-.75 12.455v2.545H13.5a.75.75 0 0 0 0 1.5h6a.75.75 0 1 0 0-1.5h-2.25v-2.545A6.251 6.251 0 0 0 16.5 4.25m0 11a4.75 4.75 0 1 0 0-9.5a4.75 4.75 0 0 0 0 9.5"
                    clipRule="evenodd"
                  ></path>
                </svg>
              )}
              <span className="text-xs text-white/80">{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default function TopInfluencers() {
  // Create multiple duplicates to ensure smooth infinite scroll
  const duplicatedInfluencers = [
    ...influencers,
    ...influencers,
    ...influencers,
  ];

  return (
    <div className="py-16 bg-gray-50">
      <style>{`
        @keyframes scrollLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-336px * 5));
          }
        }

        @keyframes scrollRight {
          from {
            transform: translateX(calc(-336px * 5));
          }
          to {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scrollLeft 25s linear infinite;
        }

        .scroll-container:hover .animate-scroll-left {
          animation-play-state: paused;
        }

        .animate-scroll-right {
          animation: scrollRight 25s linear infinite;
        }

        .scroll-container:hover .animate-scroll-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
          Top Influencers
        </h2>

        {/* First row - scrolls left */}
        <div className="overflow-hidden mb-12 scroll-container">
          <div
            className="flex animate-scroll-left"
            style={{ width: "fit-content" }}
          >
            {duplicatedInfluencers.map((inf, index) => (
              <InfluencerCard key={`row1-${inf.id}-${index}`} inf={inf} />
            ))}
          </div>
        </div>

        {/* Second row - scrolls right */}
        <div className="overflow-hidden scroll-container">
          <div
            className="flex animate-scroll-right"
            style={{ width: "fit-content" }}
          >
            {duplicatedInfluencers.map((inf, index) => (
              <InfluencerCard key={`row2-${inf.id}-${index}`} inf={inf} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
