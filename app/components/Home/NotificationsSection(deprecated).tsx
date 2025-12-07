import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  FileText,
  Bell,
  User,
  Mail,
  ArrowRight,
  MessageSquare,
  RefreshCw,
  Clock,
} from "lucide-react";

// --- 1. TYPE DEFINITIONS ---

type NotificationCategory = "payment" | "approval" | "system" | "request";

type NotificationStatus = "pinned" | "important" | "delayed" | null;

interface NotificationAction {
  label: string;
  variant: "primary" | "secondary" | "danger";
  onClick: () => void;
}

interface Notification {
  id: string;
  category: NotificationCategory;
  status: NotificationStatus;
  userImage?: string; // URL to user avatar
  icon: React.ElementType;
  title: string;
  description: string;
  timestamp: string;
  actions: NotificationAction[];
}

// --- 2. MOCK DATA ---
// This data is included here directly, as requested.

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    category: "payment",
    status: "pinned",
    icon: CheckCircle2,
    title: "Payment Received",
    description:
      "Sarah Johnson completed the Instagram campaign and payment of $2,500 has been processed.",
    timestamp: "2 hours ago",
    userImage: undefined,
    actions: [
      {
        label: "View Receipt",
        variant: "primary",
        onClick: () => alert("Viewing receipt for n1"),
      },
    ],
  },
  {
    id: "n2",
    category: "approval",
    status: "important",
    icon: FileText,
    title: "Contract Approved",
    description:
      "Mike Chen approved your collaboration contract for the fitness campaign.",
    timestamp: "4 hours ago",
    userImage: undefined,
    actions: [
      {
        label: "View Receipt",
        variant: "danger", // Using 'danger' to match the pink/purple button
        onClick: () => alert("Viewing contract for n2"),
      },
    ],
  },
  {
    id: "n3",
    category: "request",
    status: "delayed",
    icon: User, // This will be overridden by userImage, but good as a fallback
    title: "Smart Reminder",
    description:
      "Emma Wilson's delivery is 2 days overdue for the beauty campaign.",
    timestamp: "2h ago",
    userImage: "https://randomuser.me/api/portraits/women/44.jpg", // Example image
    actions: [
      {
        label: "Send Reminder",
        variant: "secondary",
        onClick: () => alert("Sending reminder for n3"),
      },
      {
        label: "Message",
        variant: "danger", // Using 'danger' to match the orange button
        onClick: () => alert("Messaging Emma"),
      },
    ],
  },
  {
    id: "n4",
    category: "request",
    status: null,
    icon: User, // Overridden by userImage
    title: "Content Delivered",
    description:
      "Alex Turner submitted final content for the travel campaign review.",
    timestamp: "1 day ago",
    userImage: "https://randomuser.me/api/portraits/men/32.jpg", // Example image
    actions: [
      {
        label: "Review content",
        variant: "secondary",
        onClick: () => alert("Reviewing content for n4"),
      },
      {
        label: "Message",
        variant: "danger", // Using 'danger' to match the orange button
        onClick: () => alert("Messaging Alex"),
      },
    ],
  },
  // --- Additional data for pagination ---
  {
    id: "n5",
    category: "system",
    status: null,
    icon: Bell,
    title: "System Update",
    description:
      "Your account password will expire in 3 days. Please update it.",
    timestamp: "1 day ago",
    userImage: undefined,
    actions: [
      {
        label: "Update Password",
        variant: "primary",
        onClick: () => alert("Updating password"),
      },
    ],
  },
  {
    id: "n6",
    category: "approval",
    status: null,
    icon: FileText,
    title: "New Contract Pending",
    description: 'A new contract from "EcoClean" is awaiting your approval.',
    timestamp: "2 days ago",
    userImage: undefined,
    actions: [
      {
        label: "Review",
        variant: "secondary",
        onClick: () => alert("Reviewing contract n6"),
      },
    ],
  },
  {
    id: "n7",
    category: "payment",
    status: null,
    icon: CheckCircle2,
    title: "Payment Processed",
    description:
      "Your monthly subscription payment of $49.99 has been processed.",
    timestamp: "3 days ago",
    userImage: undefined,
    actions: [
      {
        label: "View Invoice",
        variant: "primary",
        onClick: () => alert("Viewing invoice n7"),
      },
    ],
  },
  {
    id: "n8",
    category: "system",
    status: null,
    icon: Bell,
    title: "Maintenance Scheduled",
    description: "Scheduled maintenance will occur on Nov 10th from 2-4 AM.",
    timestamp: "4 days ago",
    userImage: undefined,
    actions: [
      {
        label: "Learn More",
        variant: "secondary",
        onClick: () => alert("Learning more about maintenance"),
      },
    ],
  },
];

const NOTIFICATIONS_PER_PAGE = 4;

// --- 3. HELPER FUNCTION & CONSTANTS ---

// Utility function to combine class names
const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

// Data for filter tabs
const TABS: { id: NotificationCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "request", label: "Requests" },
  { id: "approval", label: "Approvals" },
  { id: "payment", label: "Payments" },
  { id: "system", label: "System Updates" },
];

// Mappings for styles based on notification status
const cardStyles = {
  default: "bg-white border-transparent",
  pinned: "bg-green-50 border-green-200",
  important: "bg-pink-50 border-pink-200",
  delayed: "bg-white border-transparent", // Delayed uses a tag, not a full card color
};

const iconStyles = {
  default: "text-gray-500 bg-gray-100",
  pinned: "text-green-600 bg-green-100",
  important: "text-pink-600 bg-pink-100",
  delayed: "text-yellow-600 bg-yellow-100",
  request: "text-blue-600 bg-blue-100",
  approval: "text-purple-600 bg-purple-100",
  payment: "text-green-600 bg-green-100",
  system: "text-gray-600 bg-gray-100",
};

const getIconBgClass = (
  status: NotificationStatus,
  category: NotificationCategory,
) => {
  if (status === "pinned") return iconStyles.pinned;
  if (status === "important") return iconStyles.important;
  if (category === "payment") return iconStyles.payment;
  if (category === "approval") return iconStyles.approval;
  if (category === "request") return iconStyles.request;
  if (category === "system") return iconStyles.system;
  return iconStyles.default;
};

// --- 4. CHILD COMPONENT: NotificationCard ---

interface NotificationCardProps {
  notification: Notification;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
}) => {
  const {
    id,
    category,
    status,
    userImage,
    icon: Icon,
    title,
    description,
    timestamp,
    actions,
  } = notification;

  const cardBaseStyle =
    "flex flex-col md:flex-row items-start md:items-center p-4 rounded-xl border shadow-sm transition-all space-y-3 md:space-y-0";
  const cardBgStyle = cardStyles[status || "default"];

  const iconBgClass = getIconBgClass(status, category);

  const getButtonClass = (variant: NotificationAction["variant"]) => {
    switch (variant) {
      case "primary":
        return "bg-green-600 hover:bg-green-700 text-white";
      case "secondary":
        return "bg-white hover:bg-gray-50 text-gray-700 border border-gray-300";
      case "danger":
        // This will cover both the pink and orange button styles from the design
        return "bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white";
    }
  };

  return (
    <div className={cn(cardBaseStyle, cardBgStyle)}>
      {/* Icon or User Image */}
      <div className="flex-shrink-0 w-full md:w-auto flex items-center space-x-3">
        {userImage ? (
          <img src={userImage} alt={title} className="w-10 h-10 rounded-full" />
        ) : (
          <span
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center",
              iconBgClass,
            )}
          >
            <Icon size={20} />
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 mx-0 md:mx-4">
        <div className="flex items-center space-x-2">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          {status === "pinned" && (
            <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
              Pinned
            </span>
          )}
          {status === "important" && (
            <span className="text-xs font-medium text-pink-700 bg-pink-100 px-2 py-0.5 rounded-full">
              Important
            </span>
          )}
          {status === "delayed" && (
            <span className="text-xs font-medium text-yellow-800 bg-yellow-100 px-2 py-0.5 rounded-full">
              Delayed
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
        <p className="text-xs text-gray-400 mt-2 flex items-center">
          {timestamp}
          {status === "delayed" && (
            <Clock size={12} className="ml-1.5 text-red-500" />
          )}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row md:items-center gap-2 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-gray-100">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={action.onClick}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all w-full md:w-auto text-center",
              getButtonClass(action.variant),
            )}
          >
            {action.label}
          </button>
        ))}
        {/* The 3-dot menu icon from the design */}
        {status === "delayed" && (
          <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hidden md:block">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

// --- 5. MAIN COMPONENT: NotificationFeed ---

export const NotificationsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NotificationCategory | "all">(
    "all",
  );
  const [visibleCount, setVisibleCount] = useState(NOTIFICATIONS_PER_PAGE);

  // Memoize counts for tabs
  const tabCounts = useMemo(() => {
    const counts: Record<NotificationCategory | "all", number> = {
      all: MOCK_NOTIFICATIONS.length,
      request: 0,
      approval: 0,
      payment: 0,
      system: 0,
    };
    MOCK_NOTIFICATIONS.forEach((n) => {
      counts[n.category]++;
    });
    return counts;
  }, []); // Empty dependency array means this runs only once

  // Memoize filtered notifications
  const filteredNotifications = useMemo(() => {
    if (activeTab === "all") {
      return MOCK_NOTIFICATIONS;
    }
    return MOCK_NOTIFICATIONS.filter((n) => n.category === activeTab);
  }, [activeTab]);

  // Memoize the "slice" of notifications to show
  const visibleNotifications = useMemo(() => {
    return filteredNotifications.slice(0, visibleCount);
  }, [filteredNotifications, visibleCount]);

  const handleTabClick = (tabId: NotificationCategory | "all") => {
    setActiveTab(tabId);
    setVisibleCount(NOTIFICATIONS_PER_PAGE); // Reset pagination on tab change
  };

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + NOTIFICATIONS_PER_PAGE);
  };

  const hasMore = visibleCount < filteredNotifications.length;

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Filter Tabs */}
      <div className="flex items-center overflow-x-auto pb-2 -mx-4 px-4 md:-mx-6 md:px-6">
        <div className="flex space-x-2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count = tabCounts[tab.id];

            // Don't render a tab if there are no notifications for it (except 'All')
            if (count === 0 && tab.id !== "all") {
              return null;
            }

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                  isActive
                    ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200",
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    "ml-1.5 px-2 py-0.5 rounded-full text-xs",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-500",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notification List */}
      <div className="mt-6 space-y-4">
        {visibleNotifications.length > 0 ? (
          visibleNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
            />
          ))
        ) : (
          <div className="text-center text-gray-500 p-10 bg-white rounded-lg shadow-sm">
            No notifications in this category.
          </div>
        )}
      </div>

      {/* Load More Button */}
      {hasMore && (
        <div className="mt-8 text-center">
          <button
            onClick={handleLoadMore}
            className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 shadow-lg transition-all"
          >
            Load More Notifications
          </button>
        </div>
      )}
    </div>
  );
};
