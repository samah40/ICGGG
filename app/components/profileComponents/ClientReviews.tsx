import React from "react";

export default function ClientReviews() {
  const reviews = [
    {
      id: 1,
      brand: "Wellness Brand",
      initials: "WB",
      rating: 5,
      review:
        "Sarah delivered exceptional content that perfectly aligned with our brand values. The engagement was incredible!",
    },
    {
      id: 2,
      brand: "Wellness Brand",
      initials: "WB",
      rating: 5,
      review:
        "Sarah delivered exceptional content that perfectly aligned with our brand values. The engagement was incredible!",
    },
    {
      id: 3,
      brand: "Wellness Brand",
      initials: "WB",
      rating: 5,
      review:
        "Sarah delivered exceptional content that perfectly aligned with our brand values. The engagement was incredible!",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Client Reviews
        </h2>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Brand Avatar */}
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">
                    {review.initials}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">
                    {review.brand}
                  </h3>
                  {/* Star Rating */}
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-5 h-5 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{review.review}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
