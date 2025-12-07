import React from "react";
import {
  FaInstagram,
  FaXTwitter,
  FaLinkedin,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa6";
import { Link, useNavigate } from "react-router";
import { ChevronDown, Globe, ArrowRight } from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-gray-50 py-12 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 mb-8">
          {/* Logo and Social Icons */}
          <div>
            <Link
              to="/"
              className="text-xl sm:text-2xl block font-bold italic mb-4 sm:mb-6"
            >
              <span className="text-gray-900">Lo</span>
              <span className="bg-gradient-to-r from-[#8D0B93] via-[#D41872] to-[#F58529] text-transparent bg-clip-text inline-block">
                g
              </span>
              <span className="text-gray-900">o</span>
            </Link>
            <div className="flex space-x-3">
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FaFacebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3 sm:mb-4">
              Company
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Terms & privacy
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3 sm:mb-4">
              Resources
            </h4>
            <ul className="space-y-3 text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Help center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Affiliates
                </a>
              </li>
            </ul>
          </div>

          {/* Download Column */}
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3 sm:mb-4">
              Download
            </h4>
            <ul className="space-y-3 text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  iOS & Android
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3 sm:mb-4">
              Legal
            </h4>
            <ul className="space-y-3 text-gray-600">
              <li
                onClick={() => {
                  navigate("/PrivacyTerms");
                }}
              >
                <a className="hover:text-gray-900 transition-colors cursor-pointer">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Content Guideline
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 pt-6 sm:pt-8 border-t">
          <div className="space-y-3">
            {/* Language Selector */}
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:border-gray-400 transition-colors">
              <Globe className="w-4 h-4" />
              <span className="text-sm">English</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {/* Privacy Links */}
            <div className="space-y-1 text-sm text-gray-600">
              <div>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Do Not Sell or Share My Info
                </a>
              </div>
              <div>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Cookie settings
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-500">
              © 2024 IGCpeers Labs, Inc.
            </div>
          </div>

          {/* Right Side Links */}
          <div className="space-y-2 text-left md:text-right w-full md:w-auto">
            <div>
              <Link
                to="/Affiliate"
                className="inline-flex items-center space-x-1 text-gray-900 hover:text-gray-600 transition-colors font-medium"
              >
                <span>Affiliate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div>
              <Link
                to="/AboutUs"
                className="inline-flex items-center space-x-1 text-gray-900 hover:text-gray-600 transition-colors font-medium"
              >
                <span>About us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
