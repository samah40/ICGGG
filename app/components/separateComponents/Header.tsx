import React, { useState, useEffect } from "react";
import { MessageCircle, Bell, Menu, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router";
import ProfileMenu from "./ProfileMenu";
import { getAuthToken, authApi } from "../../services/api";

interface User {
  id: number;
  name: string;
  email: string;
  phone_number: string;
}

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  // Check authentication status on component mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();

      if (token) {
        try {
          // Try to get user data from localStorage first
          const cachedUserData = localStorage.getItem("user_data");
          if (cachedUserData) {
            const userData = JSON.parse(cachedUserData);
            setUser(userData);
            setIsAuthenticated(true);
            setIsLoadingAuth(false);
            return;
          }

          // If no cached data, fetch from API
          const userData = await authApi.me();
          setUser(userData);
          setIsAuthenticated(true);
          // Cache the user data
          localStorage.setItem("user_data", JSON.stringify(userData));
        } catch (error) {
          console.error("Auth check failed:", error);
          setIsAuthenticated(false);
          setUser(null);
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
      setIsLoadingAuth(false);
    };

    checkAuth();
  }, []);

  const navigateToRegistration = () => {
    navigate("/AccountSetup");
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinkClass = (path: string) => {
    const baseClass =
      "hover:text-gray-900 font-medium transition-colors relative group";
    return isActive(path)
      ? `text-gray-900 ${baseClass}`
      : `text-gray-600 ${baseClass}`;
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/marketplace", label: "Influencer marketplace" },
    { to: "/roi-calculator", label: "ROI calculator" },
    { to: "/requests", label: "Requests" },
  ];

  const isHomePage = location.pathname === "/";

  return (
    <header
      className={`py-4 mx-4 md:mx-0 bg-transparent px-4 top-0 left-0 right-0 z-50 sm:px-6  ${isHomePage ? "absolute" : ""}`}
    >
      <div className="lg:max-w-[1600px] mx-auto bg-white rounded-4xl shadow-xl px-2 sm:px-3 md:px-4 py-1.5 sm:py-2">
        <div className="flex justify-between items-center h-12 sm:h-14 md:h-16">
          {/* Left Side - Logo */}
          <div className="flex items-center">
            {/* Logo */}
            <Link
              to="/"
              className="text-lg sm:text-xl md:text-2xl font-medium italic"
            >
              <span className="text-gray-900">Lo</span>
              <span className="bg-gradient-to-r from-[#8D0B93] via-[#D41872] to-[#F58529] text-transparent bg-clip-text inline-block">
                g
              </span>
              <span className="text-gray-900">o</span>
            </Link>
          </div>
          <div className="flex items-center ">
            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center xl:space-x-8 lg:space-x-4 lg:ml-4 xl:ml-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={navLinkClass(link.to)}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-3 left-0 w-full h-0.5 bg-gradient-to-r from-[#8D0B93] via-[#D41872] to-[#F58529] transition-opacity ${
                      isActive(link.to)
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  ></span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Side - Language, Icons, Join Button */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 md:space-x-4">
            {/* Arabic Language with underline - Hidden on small screens */}
            <button className="hidden sm:block text-gray-700 text-xs sm:text-sm font-medium cursor-pointer pb-1">
              العربية
            </button>

            {/* Icons - Hidden on smaller screens */}
            {/* border black when url is /messages */}
            <Link to="/messages">
              <button
                className={`hidden md:block text-gray-600 hover:text-gray-900 p-2 transition-colors relative cursor-pointer ${location.pathname == "/messages" ? "border border-2 border-gray-900 rounded-full" : "border-white rounded-full"}`}
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </Link>

            {/* border when url is /notifications */}
            <Link to="/notifications">
              <button
                className={`hidden md:block text-gray-600 hover:text-gray-900 p-2 transition-colors relative cursor-pointer ${location.pathname === "/notifications" ? "border border-2 border-gray-900 rounded-full" : "border-white rounded-full"}`}
              >
                <Bell className="w-5 h-5" />
              </button>
            </Link>

            {/* Conditional rendering: Show ProfileMenu if authenticated, otherwise show Login/Join buttons */}
            {!isLoadingAuth && (
              <div className="2xl:mr-1">
                {isAuthenticated && user ? (
                  <ProfileMenu userName={user.name} userEmail={user.email} />
                ) : (
                  <>
                    {/* Login button */}
                    <Link to="/login">
                      <button className="text-gray-500 pr-4 hover:text-gray-900 cursor-pointer">
                        Login
                      </button>
                    </Link>

                    {/* Join us button - Smaller on mobile */}
                    <button
                      onClick={navigateToRegistration}
                      className="text-white px-4  sm:px-8 py-2 sm:py-4 rounded-3xl font-medium hover:shadow-lg transition-all text-sm sm:text-base"
                      style={{
                        background:
                          "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
                      }}
                    >
                      Join us
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-gray-600 hover:text-gray-900 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 mt-4 pt-4 pb-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`${navLinkClass(link.to)} px-4 py-2 rounded-lg ${
                    isActive(link.to) ? "bg-gray-50" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Icons */}
            <div className="flex items-center justify-between mt-6 px-4 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-6">
                <button className="sm:hidden text-gray-700 text-sm font-medium border-b-2 border-gray-900 pb-1">
                  العربية
                </button>
                <Link to="/messages">
                  <button className="md:hidden text-gray-600 hover:text-gray-900 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </Link>
                <Link to="/notifications">
                  <button className="md:hidden text-gray-600 hover:text-gray-900 transition-colors">
                    <Bell className="w-5 h-5" />
                  </button>
                </Link>
              </div>

              {/* Mobile Profile/Auth Section */}
              {!isLoadingAuth && (
                <div className="flex items-center space-x-3">
                  {isAuthenticated && user ? (
                    <ProfileMenu userName={user.name} userEmail={user.email} />
                  ) : (
                    <>
                      <Link to="/login">
                        <button className="text-gray-500 hover:text-gray-900 text-sm">
                          Login
                        </button>
                      </Link>
                      <button
                        onClick={navigateToRegistration}
                        className="text-white px-4 py-2 rounded-3xl font-medium hover:shadow-lg transition-all text-sm"
                        style={{
                          cursor: "pointer",
                          background:
                            "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
                        }}
                      >
                        Join us
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
