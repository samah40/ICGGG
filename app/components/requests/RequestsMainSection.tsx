import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router";
import {
  Search,
  FileText,
  Clock,
  XCircle,
  PlayCircle,
  CheckCircle,
  Instagram,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

// Type Definitions
type RequestStatus = "Pending" | "Rejected" | "In progress" | "Completed";

type ContentType =
  | "Image (Instagram)"
  | "Story (Instagram)"
  | "Short Video (TikTok)"
  | "Long Video (Youtube)"
  | "Post (Instagram)"
  | "Live Stream";

type Platform = "Instagram" | "TikTok" | "YouTube" | "Twitter" | "Facebook";

interface Influencer {
  name: string;
  handle: string;
  avatar: string;
}

interface Request {
  id: string;
  influencer: Influencer;
  status: RequestStatus;
  campaign: string;
  contentType: ContentType;
  platform: Platform;
  price: number;
  description?: string;
}

// Mock Data
const mockRequests: Request[] = [
  {
    id: "1",
    influencer: {
      name: "Sarah Johnson",
      handle: "@sarahj_brand",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    status: "Pending",
    campaign: "Instagram Campaign for New Product Launch",
    contentType: "Image (Instagram)",
    platform: "Instagram",
    price: 250.0,
  },
  {
    id: "2",
    influencer: {
      name: "Sarah Johnson",
      handle: "@sarahj_brand",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    status: "Completed",
    campaign: "Instagram Campaign for New Product Launch",
    contentType: "Image (Instagram)",
    platform: "Instagram",
    price: 250.0,
  },
  {
    id: "3",
    influencer: {
      name: "Sarah Johnson",
      handle: "@sarahj_brand",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    status: "In progress",
    campaign: "Instagram Campaign for New Product Launch",
    contentType: "Image (Instagram)",
    platform: "Instagram",
    price: 250.0,
  },
  {
    id: "4",
    influencer: {
      name: "Sarah Johnson",
      handle: "@sarahj_brand",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    status: "Rejected",
    campaign: "product Request",
    contentType: "Image (Instagram)",
    platform: "Instagram",
    price: 0,
    description: "Send a request to ship you thier product campain",
  },
  {
    id: "5",
    influencer: {
      name: "Sarah Johnson",
      handle: "@sarahj_brand",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    status: "Completed",
    campaign: "product Request",
    contentType: "Post (Instagram)",
    platform: "Instagram",
    price: 0,
    description: "Send a request to ship you thier product campain",
  },
  {
    id: "6",
    influencer: {
      name: "Michael Chen",
      handle: "@mike_creates",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    status: "Pending",
    campaign: "TikTok Challenge Campaign",
    contentType: "Short Video (TikTok)",
    platform: "TikTok",
    price: 350.0,
  },
  {
    id: "7",
    influencer: {
      name: "Emma Wilson",
      handle: "@emmawilson",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    },
    status: "In progress",
    campaign: "YouTube Product Review",
    contentType: "Long Video (Youtube)",
    platform: "YouTube",
    price: 500.0,
  },
  {
    id: "8",
    influencer: {
      name: "Alex Turner",
      handle: "@alexturner",
      avatar:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop",
    },
    status: "Rejected",
    campaign: "Instagram Story Series",
    contentType: "Story (Instagram)",
    platform: "Instagram",
    price: 150.0,
  },
  {
    id: "9",
    influencer: {
      name: "Jessica Lee",
      handle: "@jessicalee",
      avatar:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop",
    },
    status: "Completed",
    campaign: "Fashion Blog Post",
    contentType: "Post (Instagram)",
    platform: "Instagram",
    price: 400.0,
  },
  {
    id: "10",
    influencer: {
      name: "David Park",
      handle: "@davidpark",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    },
    status: "Completed",
    campaign: "product Request",
    contentType: "Long Video (Youtube)",
    platform: "YouTube",
    price: 600.0,
  },
  {
    id: "11",
    influencer: {
      name: "Omar Al-Sheikh",
      handle: "@omar_al_sheikh",
      avatar:
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
    },
    status: "In progress",
    campaign: "Live Stream Campaign",
    contentType: "Live Stream",
    platform: "YouTube",
    price: 1000.0,
  },
];

const RequestsMainSection: React.FC = () => {
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState<
    "All Requests" | RequestStatus
  >("All Requests");
  const [searchQuery, setSearchQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState("All platforms");
  const [contentTypeFilter, setContentTypeFilter] =
    useState("All content type");
  const [sortBy, setSortBy] = useState("Sort by date");
  const [visibleCount, setVisibleCount] = useState(6);

  // Get status icon
  const getStatusIcon = (status: RequestStatus) => {
    switch (status) {
      case "Pending":
        return Clock;
      case "Rejected":
        return XCircle;
      case "In progress":
        return PlayCircle;
      case "Completed":
        return CheckCircle;
    }
  };

  // Get status badge styles
  const getStatusBadgeStyles = (status: RequestStatus) => {
    switch (status) {
      case "Pending":
        return "bg-orange-100 text-orange-600";
      case "Rejected":
        return "bg-red-100 text-red-600";
      case "In progress":
        return "bg-blue-100 text-blue-600";
      case "Completed":
        return "bg-green-100 text-green-600";
    }
  };

  // Get status label for cards
  const getStatusLabel = (status: RequestStatus) => {
    switch (status) {
      case "Pending":
        return "Pending";
      case "Rejected":
        return "Rejected";
      case "In progress":
        return "In progress";
      case "Completed":
        return status === "Completed" ? "Content Uploaded" : "Accepted";
    }
  };

  // Filter and search requests
  const filteredRequests = useMemo(() => {
    let filtered = [...mockRequests];

    // Filter by status
    if (activeStatus !== "All Requests") {
      filtered = filtered.filter((req) => req.status === activeStatus);
    }

    // Filter by platform
    if (platformFilter !== "All platforms") {
      filtered = filtered.filter((req) => req.platform === platformFilter);
    }

    // Filter by content type
    if (contentTypeFilter !== "All content type") {
      filtered = filtered.filter(
        (req) => req.contentType === contentTypeFilter,
      );
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (req) =>
          req.influencer.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          req.influencer.handle
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          req.campaign.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Sort requests
    switch (sortBy) {
      case "Sort by price":
        filtered.sort((a, b) => b.price - a.price); // Descending order (highest first)
        break;
      case "Sort by name":
        filtered.sort((a, b) =>
          a.influencer.name.localeCompare(b.influencer.name),
        );
        break;
      case "Sort by date":
      default:
        // Sort by id (assuming higher id = more recent)
        filtered.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
    }

    return filtered;
  }, [activeStatus, searchQuery, platformFilter, contentTypeFilter, sortBy]);

  // Get visible requests with pagination
  const visibleRequests = filteredRequests.slice(0, visibleCount);
  const hasMore = visibleCount < filteredRequests.length;

  // Get count for each status
  const getStatusCount = (status: "All Requests" | RequestStatus): number => {
    if (status === "All Requests") {
      return mockRequests.length;
    }
    return mockRequests.filter((req) => req.status === status).length;
  };

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, filteredRequests.length));
  };

  // Reset visible count when filters change
  React.useEffect(() => {
    setVisibleCount(6);
  }, [activeStatus, searchQuery, platformFilter, contentTypeFilter, sortBy]);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-gray-200 p-6 hidden lg:block">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search Request"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        {/* Status Filters */}
        <div className="space-y-2">
          <button
            onClick={() => setActiveStatus("All Requests")}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
              activeStatus === "All Requests"
                ? "bg-orange-50 text-orange-600"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" />
              <span className="font-medium">All Requests</span>
            </div>
            <span
              className={`px-2 py-1 rounded text-sm ${
                activeStatus === "All Requests"
                  ? "bg-orange-100"
                  : "bg-gray-100"
              }`}
            >
              {getStatusCount("All Requests")}
            </span>
          </button>

          {(["Pending", "Rejected", "In progress", "Completed"] as const).map(
            (status) => {
              const IconComponent = getStatusIcon(status);
              return (
                <button
                  key={status}
                  onClick={() => setActiveStatus(status)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    activeStatus === status
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-5 h-5" />
                    <span className="font-medium">{status}</span>
                  </div>
                  <span className="px-2 py-1 rounded text-sm bg-gray-100">
                    {getStatusCount(status)}
                  </span>
                </button>
              );
            },
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {/* Mobile Search */}
          <div className="relative mb-6 lg:hidden">
            <Search className="absolute text-gray-800 left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search Request"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          {/* Filters and Action Button */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <select
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  className="flex-1 px-4 py-3 w-full md:min-w-[200px] lg:min-w-[250px] border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 appearance-none cursor-pointer text-gray-900 relative"
                >
                  <option>All platforms</option>
                  <option>Instagram</option>
                  <option>TikTok</option>
                  <option>YouTube</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
              <div className="relative">
                <select
                  value={contentTypeFilter}
                  onChange={(e) => setContentTypeFilter(e.target.value)}
                  className="flex-1 px-4 py-3 w-full md:min-w-[200px] lg:min-w-[250px] border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 appearance-none cursor-pointer text-gray-900 relative"
                >
                  <option>All content type</option>
                  {/* display instagram related content when platform is instagram */}
                  {platformFilter === "Instagram" && (
                    <>
                      <option>Image (Instagram)</option>
                      <option>Story (Instagram)</option>
                      <option>Post (Instagram)</option>
                    </>
                  )}
                  {/* display tiktok related content when platform is tiktok */}
                  {platformFilter === "TikTok" && (
                    <>
                      <option>Short Video (TikTok)</option>
                    </>
                  )}
                  {/* display youtube related content when platform is youtube */}
                  {platformFilter === "YouTube" && (
                    <>
                      <option>Long Video (Youtube)</option>
                      <option>Live Stream</option>
                    </>
                  )}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 px-4 py-3 w-full md:min-w-[200px] lg:min-w-[250px] border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 appearance-none cursor-pointer text-gray-900"
                >
                  <option value="Sort by date">Sort by date</option>
                  <option value="Sort by price">Sort by price</option>
                  <option value="Sort by name">Sort by name</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
            <Link to="/CreateRequest">
              <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap">
                Send Request
                <br className="sm:hidden" /> / Contract
              </button>
            </Link>
          </div>

          {/* Mobile Status Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto lg:hidden pb-2">
            {(
              [
                "All Requests",
                "Pending",
                "Rejected",
                "In progress",
                "Completed",
              ] as const
            ).map((status) => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeStatus === status
                    ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {status} {getStatusCount(status)}
              </button>
            ))}
          </div>

          {/* Request Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {visibleRequests.map((request) => {
              const isProductRequest =
                request.campaign.includes("product Request");
              const showPayButton =
                request.status === "Completed" && isProductRequest;

              return (
                <div
                  key={request.id}
                  className="bg-white  flex flex-col justify-between  rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={request.influencer.avatar}
                        alt={request.influencer.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {request.influencer.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {request.influencer.handle}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeStyles(request.status)}`}
                    >
                      {getStatusLabel(request.status)}
                    </span>
                  </div>

                  {/* Campaign Info */}
                  <h4 className="text-sm font-medium text-gray-900 mb-3">
                    {request.campaign}
                  </h4>

                  {/* Description for product requests */}
                  {request.description && (
                    <p className="text-sm text-gray-600 mb-3">
                      {request.description}
                    </p>
                  )}

                  {/* Content Type & Price */}
                  {!isProductRequest && (
                    <>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <Instagram className="w-4 h-4 text-pink-500" />
                        <span>{request.contentType}</span>
                      </div>
                      <div className="text-lg font-bold text-gray-900 mb-4">
                        ${request.price.toFixed(2)}
                      </div>
                    </>
                  )}

                  {/* Actions */}
                  <div className="flex items-center w-full  justify-between gap-2">
                    {showPayButton ? (
                      <button
                        onClick={() => navigate("/checkout-success")}
                        className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-lg font-medium transition-all duration-200"
                      >
                        Pay to Start Campaign
                      </button>
                    ) : (
                      <div className="flex items-center w-full  justify-between gap-2">
                        <Link
                          to="/requestOffer"
                          className="flex-1 py-3 px-4 w-full text-center xl:px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                        >
                          <button>View Details</button>
                        </Link>
                        <Link to="/messages">
                          <button className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <MessageCircle className="w-5 h-5 text-gray-600" />
                          </button>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={loadMore}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Load More Requests
              </button>
            </div>
          )}

          {/* All loaded message */}
          {!hasMore && filteredRequests.length > 0 && (
            <div className="mt-8 text-center text-gray-500 text-sm">
              All requests loaded ({filteredRequests.length} total)
            </div>
          )}

          {/* Empty state */}
          {filteredRequests.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No requests found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestsMainSection;
