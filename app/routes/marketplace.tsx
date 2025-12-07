import type { Route } from "./+types/marketplace";
import React from "react";
import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import MarketplaceFilters from "~/components/marketplaceComponents/MarketplaceFilters";
import MarketplaceHeroSection from "~/components/marketplaceComponents/MarketPlaceHeroSection";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Influencer Marketplace" },
    {
      name: "description",
      content: "Discover and connect with top influencers across all niches",
    },
  ];
}
export default function Marketplace() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <MarketplaceHeroSection />
      <MarketplaceFilters />
      <Footer />
    </div>
  );
}
