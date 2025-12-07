import type { Route } from "./+types/profile.$username";
import React, { useState } from "react";
import { useParams } from "react-router";
import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import ProfileHeader from "~/components/profileComponents/ProfileHeader";
import PerformanceOverview from "~/components/profileComponents/PerformanceOverview";
import PricingPackages from "~/components/profileComponents/PricingPackages";
import Portfolio from "~/components/profileComponents/Portfolio";
import AdvancedAnalytics from "~/components/profileComponents/AdvancedAnalytics";
import ClientReviews from "~/components/profileComponents/ClientReviews";
import influencersData from "~/data/influencerVideos.json";

export function meta({ params }: Route.MetaArgs) {
  const influencer = influencersData.influencers.find(
    (inf) => inf.username === params.username,
  );
  return [
    { title: influencer ? `${influencer.name} - Profile` : "Profile" },
    {
      name: "description",
      content: "View influencer profile and performance metrics",
    },
  ];
}

export default function ProfilePage() {
  const params = useParams();
  const influencer = influencersData.influencers.find(
    (inf) => inf.username === params.username,
  );

  // Determine initial content type based on influencer's content type
  const getInitialContentType = (): "story" | "post" | "reel" | "video" => {
    if (!influencer) return "reel";
    const contentTypeStr = influencer.contentType.toLowerCase();
    if (contentTypeStr.includes("reel") || contentTypeStr.includes("short"))
      return "reel";
    if (contentTypeStr.includes("post") || contentTypeStr.includes("static"))
      return "post";
    if (contentTypeStr.includes("story")) return "story";
    if (contentTypeStr.includes("video") || contentTypeStr.includes("youtube"))
      return "video";
    return "reel";
  };

  const [activeTab, setActiveTab] = useState<
    "All" | "Instagram" | "Facebook" | "TikTok" | "Youtube" | "Snapchat"
  >("All");
  const [contentType, setContentType] = useState<
    "story" | "post" | "reel" | "video"
  >(getInitialContentType());
  const [pricingTab, setPricingTab] = useState<"packages" | "calculator">(
    "packages",
  );
  const [selectedPackage, setSelectedPackage] = useState("post");
  const [calculatorPlatform, setCalculatorPlatform] = useState("");
  const [calculatorContentType, setCalculatorContentType] = useState("");
  const [calculatorQuantity, setCalculatorQuantity] = useState("");
  const [calculatorDuration, setCalculatorDuration] = useState("");

  if (!influencer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Influencer not found</p>
      </div>
    );
  }

  // Generate platform-specific metrics based on influencer's platforms
  const generatePlatformMetrics = () => {
    const baseFollowers = influencer.platformMetrics.followers;
    const baseEngagement = influencer.platformMetrics.engagementRate;
    const platforms = influencer.socialMediaPlatforms;

    const platformData: Record<
      string,
      { followers: number; engagementRate: number }
    > = {};

    // Distribution percentages for different platforms
    const distributions: Record<
      string,
      { followerRatio: number; engagementModifier: number }
    > = {
      Instagram: { followerRatio: 0.4, engagementModifier: 1.0 },
      TikTok: { followerRatio: 0.35, engagementModifier: 1.3 },
      Facebook: { followerRatio: 0.3, engagementModifier: 0.7 },
      Youtube: { followerRatio: 0.25, engagementModifier: 0.8 },
      Snapchat: { followerRatio: 0.2, engagementModifier: 0.9 },
    };

    platforms.forEach((platform) => {
      const dist = distributions[platform] || {
        followerRatio: 0.3,
        engagementModifier: 1.0,
      };
      platformData[platform] = {
        followers: Math.floor(baseFollowers * dist.followerRatio),
        engagementRate: parseFloat(
          (baseEngagement * dist.engagementModifier).toFixed(1),
        ),
      };
    });

    return platformData;
  };

  const platformMetrics = generatePlatformMetrics();

  // Get platform metrics based on active tab
  const getPlatformMetrics = () => {
    let followers = 0;
    let engagementRate = 0;

    if (activeTab === "All") {
      // Aggregate all platform metrics
      followers = influencer.platformMetrics.followers;
      engagementRate = influencer.platformMetrics.engagementRate;
    } else {
      // Get specific platform metrics
      const metrics = platformMetrics[activeTab];
      if (metrics) {
        followers = metrics.followers;
        engagementRate = metrics.engagementRate;
      }
    }

    return {
      followers,
      engagementRate,
      averageReach: Math.floor(followers * 0.7),
      // Use deterministic values based on followers to avoid hydration mismatch
      // Instead of Math.random(), use a formula based on follower count
      followersGrowth: Math.floor((followers % 10) + 8),
      engagementGrowth: Math.floor((followers % 8) + 5),
      reachGrowth: Math.floor((followers % 12) + 10),
      activeCampaigns: Math.floor((followers % 5) + 2),
      completedCampaigns: Math.floor((followers % 30) + 15),
    };
  };

  const metrics = getPlatformMetrics();

  // Calculate pricing based on selected options
  const calculatePrice = () => {
    if (
      !calculatorPlatform ||
      !calculatorContentType ||
      !calculatorQuantity ||
      !calculatorDuration
    ) {
      return 0;
    }

    // Get platform metrics for pricing calculation
    const platformData = platformMetrics[calculatorPlatform] || {
      followers: influencer.platformMetrics.followers * 0.3,
      engagementRate: influencer.platformMetrics.engagementRate,
    };

    // Base price calculation: (followers / 1000) * engagement_rate * content_multiplier * duration_multiplier
    const basePrice =
      (platformData.followers / 1000) * platformData.engagementRate;

    // Content type multipliers
    const contentMultipliers: Record<string, number> = {
      story: 0.15,
      post: 0.25,
      reel: 0.35,
      video: 0.45,
    };

    // Duration multipliers
    const durationMultipliers: Record<string, number> = {
      "24h": 0.8,
      "1week": 1.2,
      "1month": 1.5,
      permanent: 2.0,
    };

    const contentMultiplier = contentMultipliers[calculatorContentType] || 0.25;
    const durationMultiplier = durationMultipliers[calculatorDuration] || 1.0;
    const quantity = parseInt(calculatorQuantity) || 1;

    // Final price calculation
    const finalPrice =
      basePrice * contentMultiplier * durationMultiplier * quantity;

    return Math.round(finalPrice);
  };

  const calculatedPrice = calculatePrice();

  // Handler for video changes in portfolio cards
  const handleVideoChange = (influencerId: number, videoIndex: number) => {
    // Update video index if needed for state management
    console.log(
      `Video changed for influencer ${influencerId} to index ${videoIndex}`,
    );
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Profile Header Section */}
      <ProfileHeader influencer={influencer} />

      {/* Performance Overview Section */}
      <PerformanceOverview
        influencer={influencer}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        metrics={metrics}
        formatNumber={formatNumber}
      />

      {/* Pricing & Packages Section */}
      <PricingPackages
        influencer={influencer}
        pricingTab={pricingTab}
        setPricingTab={setPricingTab}
        selectedPackage={selectedPackage}
        setSelectedPackage={setSelectedPackage}
        calculatorPlatform={calculatorPlatform}
        setCalculatorPlatform={setCalculatorPlatform}
        calculatorContentType={calculatorContentType}
        setCalculatorContentType={setCalculatorContentType}
        calculatorQuantity={calculatorQuantity}
        setCalculatorQuantity={setCalculatorQuantity}
        calculatorDuration={calculatorDuration}
        setCalculatorDuration={setCalculatorDuration}
        calculatedPrice={calculatedPrice}
        platformMetrics={platformMetrics}
        formatNumber={formatNumber}
      />

      {/* Portfolio Section */}
      <Portfolio
        influencer={influencer}
        contentType={contentType}
        setContentType={setContentType}
        handleVideoChange={handleVideoChange}
      />

      {/* Advanced Analytics Section */}
      <AdvancedAnalytics
        influencer={influencer}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        metrics={metrics}
        platformMetrics={platformMetrics}
        formatNumber={formatNumber}
      />

      {/* Client Reviews Section */}
      <ClientReviews />

      <Footer />
    </div>
  );
}
