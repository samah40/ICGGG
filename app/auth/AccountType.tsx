import { ChevronLeft } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router";
import { getAuthToken } from "~/services/api";

export default function AccountType() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Logo */}
      <Link to="/" className="p-4">
        <div className="title text-3xl md:text-5xl font-semibold italic flex gap-3 items-center justify-center md:justify-start text-gray-900">
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-gray-900" />
          <h1>
            Lo
            <span className="bg-gradient-to-br from-[#FF057C] to-[#FFAE3A] bg-clip-text text-transparent">
              g
            </span>
            o
          </h1>
        </div>
      </Link>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-2xl shadow-lg w-full max-w-md text-center">
          <h2 className="text-2xl sm:text-3xl font-medium mb-8 text-gray-900">
            Choose an account type
          </h2>

          {/* if the user is signed up already in AccountSetup page, show the button to continue as guest */}
          {getAuthToken() && (
            <div className="flex flex-col gap-4 mt-4">
              <button
                // navigate to home page
                onClick={() => navigate("/")}
                type="button"
                className="w-full px-4 py-3 font-semibold text-lg sm:text-xl text-white rounded-lg bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform hover:scale-105"
              >
                Continue as Guest
              </button>
              <button
                onClick={() => navigate("/brand")}
                type="button"
                className="w-full px-4 py-3 font-semibold text-lg sm:text-xl text-white rounded-lg bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform hover:scale-105"
              >
                I’m a Brand
              </button>
              <button
                onClick={() => navigate("/InfluencerInformation")}
                type="button"
                className="w-full px-4 py-3 font-semibold text-lg sm:text-xl text-white rounded-lg bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] transition-transform hover:scale-105"
              >
                I’m an Influencer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
