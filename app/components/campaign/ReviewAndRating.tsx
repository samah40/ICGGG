import React from "react";
import { Megaphone, CalendarDays, Trophy, Star } from "lucide-react";
import { Link } from "react-router";

/**
 * Helper component to render the star ratings
 */
interface StarRatingProps {
  rating: number;
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {[...Array(5)].map((_, index) => {
        const isFilled = index < Math.floor(rating);
        return (
          <Star
            key={index}
            size={20}
            className={
              isFilled
                ? "fill-yellow-400 stroke-yellow-400"
                : "fill-gray-200 stroke-gray-200"
            }
          />
        );
      })}
    </div>
  );
};

/**
 * Main Campaign Review Component
 */
export const CampaignReview = () => {
  return (
    // This wrapper simulates the page background for context
    <div className="flex flex-col gap-6">
      {/* 1. Campaign Summary Card */}
      <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Campaign Name */}
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 p-3 bg-pink-100 rounded-lg">
              <Megaphone className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <span className="text-sm text-gray-500">Campaign Name</span>
              <p className="font-semibold text-gray-900">
                Summer Collection Launch
              </p>
            </div>
          </div>

          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src="https://placehold.co/40x40/6366F1/white?text=SF" // Placeholder for brand logo
              alt="StyleCo Fashion"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <span className="text-sm text-gray-500">Brand</span>
              <p className="font-semibold text-gray-900">StyleCo Fashion</p>
            </div>
          </div>

          {/* Delivery Date */}
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 p-3 bg-orange-100 rounded-lg">
              <CalendarDays className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <span className="text-sm text-gray-500">Delivery Date</span>
              <p className="font-semibold text-gray-900">March 15, 2024</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Reviews Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Brand Review */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Brand Review
          </h2>
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <p className="text-base text-gray-700">Content Quality</p>
              <div className="flex items-center gap-2">
                <StarRating rating={5} />
                <span className="font-medium text-gray-700">5.0</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-base text-gray-700">Timeliness</p>
              <div className="flex items-center gap-2">
                <StarRating rating={4} />
                <span className="font-medium text-gray-700">4.0</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-base text-gray-700">Communication</p>
              <div className="flex items-center gap-2">
                <StarRating rating={5} />
                <span className="font-medium text-gray-700">5.0</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Overall Rating */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] flex items-center justify-center mb-4">
            <Trophy size={48} className="text-white" />
          </div>

          <StarRating rating={5} className="mb-2" />

          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Overall Rating
          </h3>

          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div
              className="bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] h-2.5 rounded-full"
              style={{ width: "96%" }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">96% positive feedback</p>
        </div>
      </div>

      {/* 3. Written Review Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-900 mb-5">
          Written Review
        </h2>

        <blockquote className="text-gray-600 italic text-base leading-relaxed mb-6">
          "Absolutely fantastic work! The content exceeded our expectations in
          every way. The creativity and attention to detail really brought our
          summer collection to life. The delivery was prompt and the
          communication throughout the process was excellent. We look forward to
          working together again on future campaigns."
        </blockquote>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="https://placehold.co/40x40/E879F9/white?text=SJ" // Placeholder for avatar
              alt="Sarah Johnson"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-semibold text-gray-900">Sarah Johnson</p>
              <p className="text-sm text-gray-500">
                Brand Manager, StyleCo Fashion
              </p>
            </div>
          </div>
          <span className="text-sm text-gray-500">March 16, 2024</span>
        </div>
      </div>

      {/* 4. Your Response Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <textarea
          className="w-full p-4 text-gray-900 border border-gray-300 rounded-lg min-h-[120px] focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          placeholder="Thank the brand for their feedback and share your thoughts about the collaboration..."
        />
        <div className="flex justify-end mt-4">
          <Link to="/checkout">
            <button className="py-3 px-8 bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
              Submit Feedback
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
