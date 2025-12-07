import React, { useState, useEffect, useRef } from "react";
import {
  Globe,
  Moon,
  Sun,
  Bell,
  History,
  Gift,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { authApi, removeAuthToken } from "../../services/api";
import Modal from "./Modal";

interface ProfileMenuProps {
  userName: string;
  userEmail: string;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ userName, userEmail }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLanguageSubmenu, setShowLanguageSubmenu] = useState(false);
  const [showThemeSubmenu, setShowThemeSubmenu] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("Eng");
  const [selectedTheme, setSelectedTheme] = useState<"Light" | "Dark">("Light");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowLanguageSubmenu(false);
        setShowThemeSubmenu(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleModalOpen = () => {
    setIsModalOpen(true);
  };
  const handleModalClose = () => {
    setIsModalOpen(false);
  };
  const handleLogoutConfirm = () => {
    setIsModalOpen(false);
    handleLogout();
  };
  const handleLogout = async () => {
    try {
      await authApi.logout();
      removeAuthToken();
      localStorage.removeItem("user_id");
      localStorage.removeItem("user_data");
      // Navigate to home page
      navigate("/");
      window.location.reload();
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear local data even if API call fails
      removeAuthToken();
      localStorage.removeItem("user_id");
      localStorage.removeItem("user_data");
      navigate("/");
      window.location.reload();
    }
  };

  // Get user initials for avatar
  const getInitials = (name: string) => {
    const names = name.split(" ");
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Profile Circle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#FF057C] to-[#FFAE3A] flex items-center justify-center text-white font-semibold hover:shadow-lg transition-all"
      >
        {getInitials(userName)}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 md:w-90 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-500 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {/* User Info Section */}
          <div className="px-3 sm:px-4 py-3 sm:py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-sm sm:text-base text-gray-900 truncate">
                  {userName}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 truncate">
                  {userEmail}
                </p>
              </div>
              <Link to="/AccountSetting">
                <button className="text-gray-400 cursor-pointer p-2 rounded-full hover:border-2 hover:border-gray-400 transition-all duration-100 hover:shadow-md hover:text-gray-600">
                  <Settings className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {/* Language Option */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowLanguageSubmenu(!showLanguageSubmenu);
                  setShowThemeSubmenu(false);
                }}
                className="w-full flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                  <span className="text-sm sm:text-base text-gray-700">
                    Language
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    {selectedLanguage}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </button>

              {/* Language Submenu */}
              {showLanguageSubmenu && (
                <div className="absolute left-full top-0 ml-2 w-40 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                  <button
                    onClick={() => {
                      setSelectedLanguage("العربية");
                      setShowLanguageSubmenu(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 text-gray-700"
                  >
                    العربية
                  </button>
                  <button
                    onClick={() => {
                      setSelectedLanguage("English");
                      setShowLanguageSubmenu(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 text-gray-700"
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* Theme Option */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowThemeSubmenu(!showThemeSubmenu);
                  setShowLanguageSubmenu(false);
                }}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {selectedTheme === "Light" ? (
                    <Sun className="w-5 h-5 text-gray-600" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-600" />
                  )}
                  <span className="text-gray-700">Theme</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">{selectedTheme}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </button>

              {/* Theme Submenu */}
              {showThemeSubmenu && (
                <div className="absolute left-full top-0 ml-2 w-40 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                  <button
                    onClick={() => {
                      setSelectedTheme("Light");
                      setShowThemeSubmenu(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <Sun className="w-4 h-4" />
                    <span className="text-gray-700">Light</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTheme("Dark");
                      setShowThemeSubmenu(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <Moon className="w-4 h-4" />
                    <span className="text-gray-700">Dark</span>
                  </button>
                </div>
              )}
            </div>

            {/* Notification Toggle */}
            <button
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            >
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700">Notification</span>
              </div>
              <div
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  notificationsEnabled
                    ? "bg-gradient-to-r from-[#FF057C] to-[#FFAE3A]"
                    : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    notificationsEnabled ? "right-1" : "left-1"
                  }`}
                />
              </div>
            </button>

            {/* Request History */}
            <button className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <History className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Request History</span>
            </button>

            {/* Refer Your Friend */}
            <button className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <Gift className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Refer Your Friend</span>
            </button>

            {/* Help Center */}
            <button className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <HelpCircle className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Help Center</span>
            </button>
          </div>

          {/* Account Settings & Logout */}
          <div className="border-t border-gray-200 py-2">
            <button className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Account Settings</span>
            </button>
            <button
              onClick={handleModalOpen}
              className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors text-red-600"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title="Are you sure you want to logout?"
        children={
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handleLogoutConfirm}
              className="bg-red-100 text-red-700 font-semibold px-4 py-2 rounded-md hover:scale-105 transition-all duration-300"
            >
              Yes, Logout
            </button>
            <button
              onClick={handleModalClose}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-all duration-300"
            >
              No, Cancel
            </button>
          </div>
        }
      />
    </div>
  );
};

export default ProfileMenu;
