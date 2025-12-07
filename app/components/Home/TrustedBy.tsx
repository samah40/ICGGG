import React from "react";

// Brand logos data with custom styling
const brands = [
  {
    id: 1,
    name: "VALENTINO",
    style: "font-serif text-md md:text-2xl font-normal tracking-wider",
  },
  {
    id: 2,
    name: "KARL LAGERFELD",
    subtitle: "PARIS",
    style: "font-sans text-md md:text-2xl font-bold tracking-wide",
    subtitleStyle: "text-xs tracking-widest",
  },
  {
    id: 3,
    name: "Swiss Butter",
    style: "font-serif text-md md:text-2xl font-normal italic",
  },
  {
    id: 4,
    name: "LOEWE",
    style: "font-serif text-md md:text-2xl font-bold tracking-wider",
  },
  {
    id: 5,
    name: "Bolt",
    style: "font-sans text-md md:text-2xl font-extrabold tracking-tight",
  },
  {
    id: 6,
    name: "CHOCOMELT",
    subtitle: "INTERNATIONAL MEN OF CHOCOLATE",
    style: "font-sans text-md md:text-2xl font-bold tracking-wide",
    subtitleStyle: "text-[8px] tracking-widest",
  },
  {
    id: 7,
    name: "CASA BLANC",
    style: "font-serif text-md md:text-2xl font-normal tracking-wider",
  },
];

const BrandLogo = ({ brand }: { brand: (typeof brands)[0] }) => (
  <div className="flex-shrink-0 mx-2 md:mx-8 flex items-center  justify-center">
    <div className="flex flex-col items-center">
      <span className={`${brand.style} text-gray-800 whitespace-nowrap`}>
        {brand.name}
      </span>
      {brand.subtitle && (
        <span
          className={`${brand.subtitleStyle} text-gray-700 whitespace-nowrap mt-0.5`}
        >
          {brand.subtitle}
        </span>
      )}
    </div>
  </div>
);

export default function TrustedBy() {
  // Duplicate brands multiple times for seamless infinite scrolling
  const duplicatedBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <div className="py-12 bg-white overflow-x-hidden  border-t border-b border-gray-200">
      <style>{`
        @keyframes scrollBrands {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll-brands {
          animation: scrollBrands 30s linear infinite;
        }

        .brands-container:hover .animate-scroll-brands {
          animation-play-state: paused;
        }
      `}</style>

      <div className=" w-[90%] bg-gray-100 rounded-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          {/* Static "Trusted By" text on the left */}
          <div className="flex-shrink-0 lg:mr-12 sm:px-4 lg:py-6">
            <h3 className="lg:text-3xl text-md font-bold text-gray-800  whitespace-nowrap">
              Trusted By
            </h3>
          </div>

          {/* Scrolling brands - hide left overflow, show right */}
          <div
            className="relative py-6 bg-white rounded-xl brands-container flex-1"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 16px, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 16px, black 100%)",
            }}
          >
            <div
              className="flex animate-scroll-brands"
              style={{ width: "fit-content" }}
            >
              {duplicatedBrands.map((brand, index) => (
                <BrandLogo key={`${brand.id}-${index}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
