import React, { useState, useMemo } from "react";
import {
  CreditCard,
  FileCheck,
  Bell,
  Package,
  MoreVertical,
} from "lucide-react";

// Type Definitions
type NotificationCategory =
  | "Requests"
  | "Approvals"
  | "Payments"
  | "System Updates";

type NotificationPriority = "PINNED" | "IMPORTANT" | "DELAYED" | "NORMAL";

interface NotificationAction {
  label: string;
  variant: "primary" | "secondary" | "danger";
  onClick?: () => void;
}

interface Notification {
  id: string;
  category: NotificationCategory;
  title: string;
  description: string;
  timestamp: string;
  priority?: NotificationPriority;
  icon: "payment" | "approval" | "reminder" | "content";
  avatar?: string;
  actions: NotificationAction[];
}

// Mock Data
const mockNotifications: Notification[] = [
  {
    id: "1",
    category: "Payments",
    title: "Payment Received",
    description:
      "Sarah Johnson completed the Instagram campaign and payment of $2,500 has been processed.",
    timestamp: "2 hours ago",
    priority: "PINNED",
    icon: "payment",
    actions: [{ label: "View Receipt", variant: "primary" }],
  },
  {
    id: "2",
    category: "Approvals",
    title: "Contract Approved",
    description:
      "Mike Chen approved your collaboration contract for the fitness campaign.",
    timestamp: "4 hours ago",
    priority: "IMPORTANT",
    icon: "approval",
    actions: [{ label: "View Receipt", variant: "danger" }],
  },
  {
    id: "3",
    category: "Requests",
    title: "Smart Reminder",
    description:
      "Emma Wilson's delivery is 2 days overdue for the beauty campaign.",
    timestamp: "2h ago",
    priority: "DELAYED",
    icon: "reminder",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    actions: [
      { label: "Send Reminder", variant: "secondary" },
      { label: "Message", variant: "danger" },
    ],
  },
  {
    id: "4",
    category: "System Updates",
    title: "Content Delivered",
    description:
      "Alex Turner submitted final content for the travel campaign review.",
    timestamp: "1 day ago",
    priority: "NORMAL",
    icon: "content",
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
    actions: [
      { label: "Review content", variant: "secondary" },
      { label: "Message", variant: "danger" },
    ],
  },
  {
    id: "5",
    category: "Payments",
    title: "Payment Pending",
    description:
      "Invoice #1234 for the tech campaign is awaiting your approval.",
    timestamp: "3 hours ago",
    priority: "IMPORTANT",
    icon: "payment",
    actions: [{ label: "View Invoice", variant: "primary" }],
  },
  {
    id: "6",
    category: "Approvals",
    title: "Budget Approved",
    description: "Marketing team approved the Q4 campaign budget of $50,000.",
    timestamp: "5 hours ago",
    priority: "NORMAL",
    icon: "approval",
    actions: [{ label: "View Details", variant: "primary" }],
  },
  {
    id: "7",
    category: "Requests",
    title: "Content Request",
    description:
      "Jessica Lee requested additional assets for the fashion campaign.",
    timestamp: "6 hours ago",
    priority: "NORMAL",
    icon: "reminder",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    actions: [
      { label: "View Request", variant: "secondary" },
      { label: "Message", variant: "danger" },
    ],
  },
  {
    id: "8",
    category: "System Updates",
    title: "System Maintenance",
    description: "Scheduled maintenance on Nov 5th from 2 AM to 4 AM EST.",
    timestamp: "1 day ago",
    priority: "IMPORTANT",
    icon: "content",
    actions: [{ label: "Learn More", variant: "secondary" }],
  },
  {
    id: "9",
    category: "Payments",
    title: "Refund Processed",
    description: "Refund of $1,200 has been processed for campaign #5678.",
    timestamp: "2 days ago",
    priority: "NORMAL",
    icon: "payment",
    actions: [{ label: "View Receipt", variant: "primary" }],
  },
  {
    id: "10",
    category: "Approvals",
    title: "Campaign Approved",
    description: "Holiday campaign has been approved by the creative director.",
    timestamp: "2 days ago",
    priority: "NORMAL",
    icon: "approval",
    actions: [{ label: "View Campaign", variant: "primary" }],
  },
];

const NotificationFeed: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"All" | NotificationCategory>(
    "All",
  );
  const [visibleCount, setVisibleCount] = useState<number>(4);

  // Get icon component based on type
  const getIconComponent = (iconType: string) => {
    switch (iconType) {
      case "payment":
        return CreditCard;
      case "approval":
        return FileCheck;
      case "reminder":
        return Bell;
      case "content":
        return Package;
      default:
        return Bell;
    }
  };

  // Get priority styles
  const getPriorityStyles = (priority?: NotificationPriority) => {
    switch (priority) {
      case "PINNED":
        return {
          container: "bg-green-50 border-l-4 border-green-500",
          badge: "bg-green-100 text-green-700",
        };
      case "IMPORTANT":
        return {
          container: "bg-pink-50 border-l-4 border-pink-500",
          badge: "bg-pink-100 text-pink-700",
        };
      case "DELAYED":
        return {
          container: "bg-white border-l-4 border-orange-400",
          badge: "bg-orange-100 text-orange-700",
        };
      default:
        return {
          container: "bg-white border-l-4 border-transparent",
          badge: "",
        };
    }
  };

  // Get button styles
  const getButtonStyles = (variant: NotificationAction["variant"]) => {
    switch (variant) {
      case "primary":
        return "bg-green-500 hover:bg-green-600 text-white";
      case "danger":
        return "bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white";
      case "secondary":
        return "bg-gray-100 hover:bg-gray-200 text-gray-700";
    }
  };

  // Filter notifications based on active tab
  const filteredNotifications = useMemo(() => {
    if (activeTab === "All") {
      return mockNotifications;
    }
    return mockNotifications.filter((notif) => notif.category === activeTab);
  }, [activeTab]);

  // Get visible notifications with pagination
  const visibleNotifications = filteredNotifications.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNotifications.length;

  // Get count for each category
  const getCategoryCount = (category: "All" | NotificationCategory): number => {
    if (category === "All") {
      return mockNotifications.length;
    }
    return mockNotifications.filter((n) => n.category === category).length;
  };

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, filteredNotifications.length));
  };

  // Reset visible count when tab changes
  React.useEffect(() => {
    setVisibleCount(4);
  }, [activeTab]);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
        {(
          [
            "All",
            "Requests",
            "Approvals",
            "Payments",
            "System Updates",
          ] as const
        ).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 flex items-center gap-2 ${
              activeTab === tab
                ? "bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab}
            <span
              className={`text-xs sm:text-sm px-2 py-0.5 rounded-full ${
                activeTab === tab ? "bg-white/20" : "bg-gray-200"
              }`}
            >
              {getCategoryCount(tab)}
            </span>
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {visibleNotifications.map((notification) => {
          const IconComponent = getIconComponent(notification.icon);
          const priorityStyles = getPriorityStyles(notification.priority);

          return (
            <div
              key={notification.id}
              className={`${priorityStyles.container} rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200`}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Icon/Avatar */}
                <div className="flex-shrink-0">
                  {notification.avatar ? (
                    <div className="relative">
                      <img
                        src={notification.avatar}
                        alt=""
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                      />
                      {notification.priority === "DELAYED" && (
                        <div className="absolute -bottom-1 -right-1 bg-red-500 rounded-full p-1">
                          <Bell className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center ${
                        notification.priority === "PINNED"
                          ? "bg-green-100"
                          : notification.priority === "IMPORTANT"
                            ? "bg-pink-100"
                            : "bg-gray-100"
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 ${
                          notification.priority === "PINNED"
                            ? "text-green-600"
                            : notification.priority === "IMPORTANT"
                              ? "text-pink-600"
                              : "text-gray-600"
                        }`}
                      />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                        {notification.title}
                      </h3>
                      {notification.priority &&
                        notification.priority !== "NORMAL" && (
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${priorityStyles.badge}`}
                          >
                            {notification.priority}
                          </span>
                        )}
                    </div>
                    <button className="self-start sm:self-auto text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-sm sm:text-base text-gray-600 mb-3">
                    {notification.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <span className="text-xs sm:text-sm text-gray-500 flex items-center gap-1">
                      {notification.timestamp}
                      {notification.priority === "DELAYED" && (
                        <span className="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
                      )}
                    </span>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {notification.actions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={action.onClick}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${getButtonStyles(action.variant)}`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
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
            className="px-8 py-3 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200 text-sm sm:text-base"
          >
            Load More Notifications
          </button>
        </div>
      )}

      {/* No more notifications message */}
      {!hasMore && filteredNotifications.length > 0 && (
        <div className="mt-8 text-center text-gray-500 text-sm">
          All notifications loaded ({filteredNotifications.length} total)
        </div>
      )}

      {/* Empty state */}
      {filteredNotifications.length === 0 && (
        <div className="text-center py-12">
          <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No notifications in this category</p>
        </div>
      )}
    </div>
  );
};

export default NotificationFeed;
