import React, { useState, useEffect } from "react";
import {
  Calculator,
  TrendingUp,
  Users,
  Eye,
  MousePointerClick,
  DollarSign,
  ShoppingCart,
  Lightbulb,
  RotateCcw,
  ChevronDown,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type BudgetType = "low" | "medium" | "high";

interface CampaignInputs {
  budgetType: BudgetType;
  campaignBudget: number;
  targetPlatform: string;
  numberOfInfluencers: number;
  averageFollowers: number;
  averageOrderValue: number;
  viewRate: number;
  engagementRate: number;
  conversionRate: number;
}

interface CalculatedResults {
  roi: number;
  totalPotentialReach: number;
  expectedImpressions: number;
  expectedEngagements: number;
  cpm: number;
  cpe: number;
  expectedSales: number;
  expectedRevenue: number;
}

const ROICalculatorMain = () => {
  const [inputs, setInputs] = useState<CampaignInputs>({
    budgetType: "low",
    campaignBudget: 5000,
    targetPlatform: "instagram",
    numberOfInfluencers: 5,
    averageFollowers: 50000,
    averageOrderValue: 50,
    viewRate: 60.0,
    engagementRate: 5.0,
    conversionRate: 1.5,
  });

  const [results, setResults] = useState<CalculatedResults>({
    roi: 0,
    totalPotentialReach: 0,
    expectedImpressions: 0,
    expectedEngagements: 0,
    cpm: 0,
    cpe: 0,
    expectedSales: 0,
    expectedRevenue: 0,
  });

  // Country benchmarks based on platform
  const countryBenchmarks = {
    instagram: {
      saudiArabia: { engagement: 3.5, cpm: 15 },
      uae: { engagement: 2.8, cpm: 12 },
      egypt: { engagement: 4.2, cpm: 8 },
    },
    tiktok: {
      saudiArabia: { engagement: 7.2, cpm: 10 },
      uae: { engagement: 6.5, cpm: 9 },
      egypt: { engagement: 8.1, cpm: 6 },
    },
    facebook: {
      saudiArabia: { engagement: 2.1, cpm: 18 },
      uae: { engagement: 1.9, cpm: 15 },
      egypt: { engagement: 2.8, cpm: 10 },
    },
  };

  // Platform comparison data
  const platformComparison = {
    instagram: { reachMultiplier: 1.2, engagementMultiplier: 1.0 },
    tiktok: { reachMultiplier: 1.5, engagementMultiplier: 1.25 },
    facebook: { reachMultiplier: 0.8, engagementMultiplier: 0.7 },
    youtube: { reachMultiplier: 1.1, engagementMultiplier: 0.9 },
    snapchat: { reachMultiplier: 0.9, engagementMultiplier: 0.8 },
  };

  // Calculate results whenever inputs change
  useEffect(() => {
    calculateROI();
  }, [inputs]);

  const calculateROI = () => {
    const {
      campaignBudget,
      numberOfInfluencers,
      averageFollowers,
      averageOrderValue,
      viewRate,
      engagementRate,
      conversionRate,
      targetPlatform,
    } = inputs;

    // Calculate metrics
    const totalPotentialReach = numberOfInfluencers * averageFollowers;
    const expectedImpressions = Math.round(
      totalPotentialReach * (viewRate / 100),
    );
    const expectedEngagements = Math.round(
      expectedImpressions * (engagementRate / 100),
    );

    // CPM and CPE calculations
    const cpm =
      expectedImpressions > 0
        ? Number(((campaignBudget / expectedImpressions) * 1000).toFixed(2))
        : 0;
    const cpe =
      expectedEngagements > 0
        ? Number((campaignBudget / expectedEngagements).toFixed(2))
        : 0;

    // Sales and Revenue
    const expectedSales = Math.round(
      expectedEngagements * (conversionRate / 100),
    );
    const expectedRevenue = expectedSales * averageOrderValue;

    // ROI Calculation
    const roi =
      campaignBudget > 0
        ? Number(
            (
              ((expectedRevenue - campaignBudget) / campaignBudget) *
              100
            ).toFixed(1),
          )
        : 0;

    setResults({
      roi,
      totalPotentialReach,
      expectedImpressions,
      expectedEngagements,
      cpm,
      cpe,
      expectedSales,
      expectedRevenue,
    });
  };

  const handleInputChange = (field: keyof CampaignInputs, value: any) => {
    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBudgetTypeChange = (type: BudgetType) => {
    let budget = 5000;
    if (type === "medium") budget = 15000;
    if (type === "high") budget = 50000;

    setInputs((prev) => ({
      ...prev,
      budgetType: type,
      campaignBudget: budget,
    }));
  };

  const handleApply = () => {
    calculateROI();
  };

  const handleReset = () => {
    setInputs({
      budgetType: "low",
      campaignBudget: 5000,
      targetPlatform: "instagram",
      numberOfInfluencers: 5,
      averageFollowers: 50000,
      averageOrderValue: 50,
      viewRate: 60.0,
      engagementRate: 5.0,
      conversionRate: 1.5,
    });
  };

  // Chart data
  const chartData = [
    {
      name: "Potential Reach",
      value: results.totalPotentialReach,
      fill: "#000000",
    },
    {
      name: "Expected Impression",
      value: results.expectedImpressions,
      fill: "#FFA07A",
    },
    {
      name: "Expected Engagements",
      value: results.expectedEngagements,
      fill: "#E91E63",
    },
    {
      name: "Expected Earnings",
      value: results.expectedRevenue,
      fill: "#FF4081",
    },
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const platform = inputs.targetPlatform as keyof typeof countryBenchmarks;
  const currentBenchmarks =
    countryBenchmarks[platform] || countryBenchmarks.instagram;

  return (
    <div className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left Side - Campaign Inputs */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="w-6 h-6 text-gray-700" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Campaign Inputs
                </h2>
              </div>

              {/* Budget Type Selector */}
              <div className="bg-gray-100 rounded-full p-1 mb-6 flex">
                {(["low", "medium", "high"] as BudgetType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => handleBudgetTypeChange(type)}
                    className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
                      inputs.budgetType === type
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)} Budget
                  </button>
                ))}
              </div>

              {/* Campaign Budget Input */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2 font-medium">
                  Campaign Budget $
                </label>
                <input
                  type="number"
                  value={inputs.campaignBudget}
                  onChange={(e) =>
                    handleInputChange("campaignBudget", Number(e.target.value))
                  }
                  className="w-full text-black px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter budget amount"
                />
              </div>

              {/* Target Platform Dropdown */}
              <div className="mb-6 relative">
                <label className="block text-gray-700 mb-2 font-medium">
                  Target platform
                </label>
                <div className="relative">
                  <select
                    value={inputs.targetPlatform}
                    onChange={(e) =>
                      handleInputChange("targetPlatform", e.target.value)
                    }
                    className="w-full text-black px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500 appearance-none bg-white"
                  >
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="facebook">Facebook</option>
                    <option value="youtube">YouTube</option>
                    <option value="snapchat">Snapchat</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Number of Influencers */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2 font-medium">
                  Number of influencers
                </label>
                <input
                  type="number"
                  value={inputs.numberOfInfluencers}
                  onChange={(e) =>
                    handleInputChange(
                      "numberOfInfluencers",
                      Number(e.target.value),
                    )
                  }
                  className="w-full text-black px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter number of influencers"
                />
              </div>

              {/* Average Followers */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2 font-medium">
                  Average Followers per influencers
                </label>
                <input
                  type="number"
                  value={inputs.averageFollowers}
                  onChange={(e) =>
                    handleInputChange(
                      "averageFollowers",
                      Number(e.target.value),
                    )
                  }
                  className="w-full text-black px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter average followers"
                />
              </div>

              {/* Apply and Reset Buttons */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={handleApply}
                  className="flex-1 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all"
                  style={{
                    background:
                      "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
                  }}
                >
                  Apply
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-medium hover:bg-gray-300 transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>

              {/* Average Order Value */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2 font-medium">
                  Average order Value ($)
                </label>
                <input
                  type="number"
                  value={inputs.averageOrderValue}
                  onChange={(e) =>
                    handleInputChange(
                      "averageOrderValue",
                      Number(e.target.value),
                    )
                  }
                  className="w-full text-black px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter average order value"
                />
              </div>

              {/* Sliders */}
              <div className="space-y-6">
                {/* View Rate Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-gray-700 font-medium">
                      View Rate
                    </label>
                    <span className="text-pink-600 font-bold">
                      {inputs.viewRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="0.1"
                      value={inputs.viewRate}
                      onChange={(e) =>
                        handleInputChange("viewRate", Number(e.target.value))
                      }
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #FF057C 0%, #FF057C ${inputs.viewRate}%, #E5E7EB ${inputs.viewRate}%, #E5E7EB 100%)`,
                      }}
                    />
                  </div>
                </div>

                {/* Engagement Rate Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-gray-700 font-medium">
                      Engagement Rate
                    </label>
                    <span className="text-pink-600 font-bold">
                      {inputs.engagementRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="20"
                      step="0.1"
                      value={inputs.engagementRate}
                      onChange={(e) =>
                        handleInputChange(
                          "engagementRate",
                          Number(e.target.value),
                        )
                      }
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #FF057C 0%, #FF057C ${(inputs.engagementRate / 20) * 100}%, #E5E7EB ${(inputs.engagementRate / 20) * 100}%, #E5E7EB 100%)`,
                      }}
                    />
                  </div>
                </div>

                {/* Conversion Rate Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-gray-700 font-medium">
                      Conversion Rate
                    </label>
                    <span className="text-pink-600 font-bold">
                      {inputs.conversionRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="0.1"
                      value={inputs.conversionRate}
                      onChange={(e) =>
                        handleInputChange(
                          "conversionRate",
                          Number(e.target.value),
                        )
                      }
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #FF057C 0%, #FF057C ${(inputs.conversionRate / 10) * 100}%, #E5E7EB ${(inputs.conversionRate / 10) * 100}%, #E5E7EB 100%)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Results */}
          <div className="lg:col-span-3 space-y-6">
            {/* Forecasted Results */}
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-pink-600" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Forecasted Results
                </h2>
              </div>

              {/* ROI Display */}
              <div
                className="rounded-2xl p-6 mb-6"
                style={{
                  background:
                    results.roi >= 0
                      ? "linear-gradient(to right, #FFE5E5 0%, #FFF5E5 100%)"
                      : "linear-gradient(to right, #FFE5E5 0%, #FFE5E5 100%)",
                }}
              >
                <p className="text-sm text-gray-700 mb-1">
                  Return on Investment (ROI)
                </p>
                <p className="text-4xl font-bold text-gray-900">
                  {results.roi >= 0 ? "+" : ""}
                  {results.roi}%
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">Total Potential Reach</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {formatNumber(results.totalPotentialReach)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">Expected Impressions</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {formatNumber(results.expectedImpressions)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <MousePointerClick className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">Expected Engagements</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {formatNumber(results.expectedEngagements)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">
                      CPM (Cost Per 1000 Impressions)
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${results.cpm}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">
                      CPE (Cost Per Engagement)
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${results.cpe}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">Expected Sales</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {formatNumber(results.expectedSales)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">Expected Revenue</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${formatNumber(results.expectedRevenue)}
                  </span>
                </div>
              </div>
            </div>

            {/* Platform Performance Comparison Chart */}
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Platform Performance Comparison
              </h3>

              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-black rounded-full"></div>
                  <span className="text-black">Potential Reach</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#FFA07A] rounded-full"></div>
                  <span className="text-black">Expected Impression</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#E91E63] rounded-full"></div>
                  <span className="text-black">Expected Engagements</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#FF4081] rounded-full"></div>
                  <span className="text-black">Expected Earnings</span>
                </div>
              </div>

              <ResponsiveContainer width="95%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    angle={-15}
                    textAnchor="end"
                    height={100}
                    // center the x axis
                  />
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    tick={{ fontSize: 12 }}
                    label={{
                      value: "Reach",
                      angle: -90,
                      position: "left",
                      dx: 4,
                    }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 12 }}
                    label={{
                      value: "Engagement",
                      angle: 90,
                      position: "insideRight",
                    }}
                  />
                  <Tooltip formatter={(value: number) => formatNumber(value)} />
                  <Bar
                    dataKey="value"
                    fill="#8884d8"
                    yAxisId="left"
                    radius={[8, 8, 0, 0]}
                  >
                    {chartData.map((entry, index) => (
                      <Bar key={index} dataKey="value" fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculatorMain;
