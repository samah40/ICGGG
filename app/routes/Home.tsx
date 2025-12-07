import React from "react";
import AIModelSection from "~/components/Home/AIModelSection";
import CTASection from "~/components/Home/CTASection";
import Footer from "~/components/separateComponents/Footer";
import Header from "~/components/separateComponents/Header";
import HowItWorks from "~/components/Home/HowItWorks";
import TopInfluencers from "~/components/Home/TopInfluencers";
import TransparentPricing from "~/components/Home/TransparentPricing";
import WhyInfluencerMarketing from "~/components/Home/WhyInfluencerMarketing";
import TrustedBy from "~/components/Home/TrustedBy";
import HeroSection from "../components/Home/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen max-w-screen  bg-white">
      <div className=" top-0 left-0 right-0 bg-transparent">
        <Header />
      </div>
      <div className="relative z-10">
        <HeroSection />
      </div>
      <TransparentPricing />
      <WhyInfluencerMarketing />
      <AIModelSection />
      <HowItWorks />
      <TopInfluencers />
      <TrustedBy />
      <CTASection />
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
