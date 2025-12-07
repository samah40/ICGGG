import React from "react";
import { Link } from "react-router";
import { Check } from "lucide-react";

interface CheckoutSuccessPageProps {
  onFollowRequests?: () => void;
}

const CheckoutSuccessPage: React.FC<CheckoutSuccessPageProps> = ({
  onFollowRequests,
}) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            {/* Animated Circle Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>

            {/* Check Icon */}
            <div className="relative bg-gradient-to-br from-pink-500 to-orange-500 rounded-full p-8 shadow-2xl">
              <Check className="w-24 h-24 text-white stroke-[3]" />
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Congratulation.
            <br />
            Request had been sent
          </h1>
          <p className="text-lg text-gray-600">
            Waiting for Influencer's Approval
          </p>
        </div>

        {/* Follow Your Requests Button */}
        <Link to="/checkout">
          <button
            onClick={onFollowRequests}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            Follow your Requests
          </button>
        </Link>

        {/* Optional: Additional Info */}
        <div className="mt-12 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-600 leading-relaxed">
            You will receive a notification once the influencer reviews and
            approves your request. You can track the status of all your requests
            in the requests dashboard.
          </p>
        </div>

        {/* Optional: Back to Home Link */}
        <div className="mt-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccessPage;
