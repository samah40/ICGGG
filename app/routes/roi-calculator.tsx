import type { Route } from "./+types/roi-calculator";
import React, { useState } from "react";
import Header from "~/components/separateComponents/Header";
import Footer from "~/components/separateComponents/Footer";
import ROIheroSection from "~/components/ROI/ROIheroSection";
import ROICalculatorMain from "~/components/ROI/ROICalculatorMain";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ROI Calculator - Influencer Marketing" },
    {
      name: "description",
      content:
        "Calculate your influencer marketing campaign ROI with our advanced calculator",
    },
  ];
}

export default function ROICalculator() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <ROIheroSection />
      <ROICalculatorMain />
      <Footer />
    </div>
  );
}
