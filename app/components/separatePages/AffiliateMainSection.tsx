import React, { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Info, Share2 } from "lucide-react";

const AffiliateMainSection = () => {
  const referralUrl = "https://platform.com/ref/abc123";
  const [copied, setCopied] = useState(false);

  const summaryStats = [
    { label: "Total Referrals", value: "50", progress: "80%" },
    { label: "Brands Registered", value: "25", progress: "55%" },
    { label: "Influencers Active", value: "22", progress: "48%" },
    { label: "Valid Referrals", value: "47", progress: "75%" },
  ];

  const handleCopy = useCallback(async () => {
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        navigator.clipboard.writeText
      ) {
        await navigator.clipboard.writeText(referralUrl);
        setCopied(true);
        return;
      }

      if (typeof document === "undefined") {
        return;
      }

      const textArea = document.createElement("textarea");
      textArea.value = referralUrl;
      textArea.style.position = "fixed";
      textArea.style.top = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy referral link", error);
    }
  }, [referralUrl]);

  const handleShare = useCallback(async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Join me on the platform",
          text: "Use my referral link to sign up!",
          url: referralUrl,
        });
        return;
      } catch (error) {
        console.error("Sharing failed", error);
      }
    }

    handleCopy();
  }, [handleCopy, referralUrl]);

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const mainRef = useRef<HTMLDivElement | null>(null);
  const scrollToMainSection = () => {
    if (mainRef.current) {
      mainRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <section
        className="text-white py-20"
        style={{
          background:
            "linear-gradient(to right, #FF057C 0%, #F77839 61%, #FFAE3A 100%)",
        }}
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Main Title */}
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Affiliate Dashboard
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl mb-6 opacity-90 max-w-4xl mx-auto">
              Earn Money with Us.
            </p>

            {/* make */}

            <button onClick={scrollToMainSection} className="cursor-pointer">
              <svg
                width="285"
                height="56"
                viewBox="0 0 285 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_1962_1532)">
                  <rect width="285" height="56" rx="8" fill="white" />
                  <path
                    d="M53.8431 18.4H70.2231V22.04H64.2311V38H59.8071V22.04H53.8431V18.4ZM81.12 26.688C80.112 26.5947 79.2253 26.716 78.46 27.052C77.7133 27.388 77.1346 27.8733 76.724 28.508C76.332 29.1427 76.136 29.8987 76.136 30.776L75.044 30.58C75.044 28.9373 75.2866 27.5373 75.772 26.38C76.276 25.2227 76.9853 24.336 77.9 23.72C78.8146 23.104 79.888 22.796 81.12 22.796V26.688ZM71.824 22.964H76.136V38H71.824V22.964ZM88.3002 31.476C87.4789 31.476 86.8629 31.616 86.4522 31.896C86.0415 32.176 85.8362 32.624 85.8362 33.24C85.8362 33.8373 86.0415 34.3133 86.4522 34.668C86.8815 35.004 87.4602 35.172 88.1882 35.172C88.8229 35.172 89.3829 35.0693 89.8682 34.864C90.3722 34.64 90.7829 34.3507 91.1002 33.996C91.4362 33.6227 91.6415 33.1933 91.7162 32.708L92.3602 35.116C91.9309 36.124 91.2589 36.8893 90.3442 37.412C89.4295 37.9347 88.3095 38.196 86.9842 38.196C85.9202 38.196 84.9962 37.9907 84.2122 37.58C83.4469 37.1693 82.8495 36.6093 82.4202 35.9C82.0095 35.1907 81.8042 34.388 81.8042 33.492C81.8042 32.092 82.2989 30.9907 83.2882 30.188C84.2775 29.3853 85.6962 28.9747 87.5442 28.956H92.1362V31.476H88.3002ZM91.6882 28.676C91.6882 27.8547 91.4175 27.2107 90.8762 26.744C90.3535 26.2773 89.5789 26.044 88.5522 26.044C87.8802 26.044 87.1615 26.1653 86.3962 26.408C85.6309 26.632 84.8562 26.9587 84.0722 27.388L82.7282 24.588C83.4749 24.196 84.2029 23.8693 84.9122 23.608C85.6215 23.3467 86.3495 23.1507 87.0962 23.02C87.8429 22.8707 88.6549 22.796 89.5322 22.796C91.5669 22.796 93.1349 23.272 94.2362 24.224C95.3375 25.176 95.8975 26.492 95.9162 28.172L95.9442 38H91.7162L91.6882 28.676ZM109.712 27.948C109.32 27.444 108.835 27.052 108.256 26.772C107.677 26.492 107.015 26.352 106.268 26.352C105.577 26.352 104.961 26.5293 104.42 26.884C103.879 27.22 103.449 27.7053 103.132 28.34C102.833 28.956 102.684 29.684 102.684 30.524C102.684 31.3453 102.833 32.0733 103.132 32.708C103.449 33.3427 103.879 33.8373 104.42 34.192C104.961 34.528 105.577 34.696 106.268 34.696C107.033 34.696 107.715 34.556 108.312 34.276C108.909 33.9773 109.395 33.5387 109.768 32.96L112.736 34.92C112.101 35.9467 111.205 36.74 110.048 37.3C108.909 37.86 107.584 38.14 106.072 38.14C104.541 38.14 103.197 37.8227 102.04 37.188C100.883 36.5533 99.9772 35.6667 99.3239 34.528C98.6892 33.3707 98.3719 32.036 98.3719 30.524C98.3719 28.9933 98.6892 27.6493 99.3239 26.492C99.9772 25.3347 100.883 24.4387 102.04 23.804C103.216 23.1507 104.56 22.824 106.072 22.824C107.528 22.824 108.816 23.0947 109.936 23.636C111.056 24.1587 111.952 24.9053 112.624 25.876L109.712 27.948ZM115.577 17.224H119.889V38H115.577V17.224ZM125.405 22.964H130.305L119.637 34.136V29.068L125.405 22.964ZM124.425 28.256L130.557 38H125.461L121.261 30.832L124.425 28.256ZM140.404 18.4H144.436L155.104 32.792L153.956 33.184V18.4H158.128V38H154.124L143.456 23.636L144.632 23.244V38H140.404V18.4ZM169.19 22.824C170.796 22.824 172.205 23.1413 173.418 23.776C174.632 24.4107 175.574 25.3067 176.246 26.464C176.918 27.6027 177.254 28.9373 177.254 30.468C177.254 31.9987 176.918 33.3427 176.246 34.5C175.574 35.6573 174.632 36.5533 173.418 37.188C172.205 37.8227 170.796 38.14 169.19 38.14C167.585 38.14 166.166 37.8227 164.934 37.188C163.721 36.5533 162.778 35.6573 162.106 34.5C161.434 33.3427 161.098 31.9987 161.098 30.468C161.098 28.9373 161.434 27.6027 162.106 26.464C162.778 25.3067 163.721 24.4107 164.934 23.776C166.166 23.1413 167.585 22.824 169.19 22.824ZM169.19 26.268C168.444 26.268 167.781 26.4453 167.202 26.8C166.642 27.1547 166.204 27.6587 165.886 28.312C165.569 28.9467 165.41 29.684 165.41 30.524C165.41 31.364 165.569 32.1107 165.886 32.764C166.204 33.3987 166.642 33.9027 167.202 34.276C167.781 34.6307 168.444 34.808 169.19 34.808C169.937 34.808 170.59 34.6307 171.15 34.276C171.71 33.9027 172.149 33.3987 172.466 32.764C172.784 32.1107 172.942 31.364 172.942 30.524C172.942 29.684 172.784 28.9467 172.466 28.312C172.149 27.6587 171.71 27.1547 171.15 26.8C170.59 26.4453 169.937 26.268 169.19 26.268ZM177.457 22.964H181.853L185.213 33.884L188.461 22.964H192.689L195.993 33.884L199.297 22.964H203.553L198.065 38H193.753L190.533 27.864L187.285 38H182.973L177.457 22.964Z"
                    fill="url(#paint0_linear_1962_1532)"
                  />
                  <path
                    d="M214.833 28H228.167M228.167 28L223.167 23M228.167 28L223.167 33"
                    stroke="#CB1676"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <g filter="url(#filter0_f_1962_1532)">
                    <circle cx="191.5" cy="43" r="8" fill="#CB1676" />
                  </g>
                  <g filter="url(#filter1_f_1962_1532)">
                    <ellipse
                      cx="51.5"
                      cy="12.5"
                      rx="9"
                      ry="9.5"
                      fill="#FFAB2D"
                    />
                  </g>
                  <g filter="url(#filter2_f_1962_1532)">
                    <circle cx="142.5" cy="58" r="8" fill="#1A237E" />
                  </g>
                </g>
                <defs>
                  <filter
                    id="filter0_f_1962_1532"
                    x="155.5"
                    y="7"
                    width="72"
                    height="72"
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                  >
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="14"
                      result="effect1_foregroundBlur_1962_1532"
                    />
                  </filter>
                  <filter
                    id="filter1_f_1962_1532"
                    x="14.5"
                    y="-25"
                    width="74"
                    height="75"
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                  >
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="14"
                      result="effect1_foregroundBlur_1962_1532"
                    />
                  </filter>
                  <filter
                    id="filter2_f_1962_1532"
                    x="106.5"
                    y="22"
                    width="72"
                    height="72"
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                  >
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="14"
                      result="effect1_foregroundBlur_1962_1532"
                    />
                  </filter>
                  <linearGradient
                    id="paint0_linear_1962_1532"
                    x1="150.062"
                    y1="1.4"
                    x2="133.266"
                    y2="73.2676"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0.105523" stop-color="#8D0B93" />
                    <stop offset="0.485136" stop-color="#D41872" />
                    <stop offset="0.926414" stop-color="#F58529" />
                  </linearGradient>
                  <clipPath id="clip0_1962_1532">
                    <rect width="285" height="56" rx="8" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
          </div>
        </div>
      </section>
      <section ref={mainRef} className=" py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-[#1C1C1E]">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-4">
              <div className="text-sm text-[#8F8F8F] tracking-wide uppercase">
                Current Balance
              </div>
              <div className="text-4xl font-semibold text-[#111111]">$120</div>
              <div className="text-[#8F8F8F]">Available for withdrawal</div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-4">
              <div className="text-sm text-[#8F8F8F] tracking-wide uppercase">
                Total Earnings
              </div>
              <div className="text-4xl font-semibold text-[#111111]">$350</div>
              <div className="text-[#8F8F8F]">Since joining</div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-4">
              <div className="text-sm text-[#8F8F8F] tracking-wide uppercase">
                Referral link
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex-1 min-w-[240px]">
                  <div className="w-full bg-[#F4F4F4] rounded-2xl px-4 py-3 text-[#5A5A5A] border border-gray-200">
                    {referralUrl}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 rounded-2xl text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] shadow-md transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-400"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? "Copied" : "Copy"}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 rounded-2xl border border-transparent bg-white text-[#FF4F79] shadow-[0_0_0_1px_rgba(255,79,121,0.2)] transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-400"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-3xl shadow-xl p-8 space-y-8">
            <div className="text-2xl font-semibold text-[#111111]">
              Referrals Summary
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {summaryStats.map((stat) => (
                <div key={stat.label} className="space-y-3">
                  <div className="text-5xl font-semibold text-[#111111]">
                    {stat.value}
                  </div>
                  <div className="text-sm uppercase tracking-wide text-[#8F8F8F]">
                    {stat.label}
                  </div>
                  <div className="h-2 bg-[#F0F0F0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A]"
                      style={{ width: stat.progress }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 bg-[#FFEBDC] text-[#8F4E2F] rounded-2xl px-4 py-4">
              <span className="inline-flex items-center justify-center bg-white rounded-full p-1.5 shadow">
                <Info className="w-4 h-4 text-[#FF4F79]" />
              </span>
              <p className="text-sm leading-relaxed">
                You will get 10% from every Brand/Influencer who makes their
                first campaign through your link
              </p>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-3xl shadow-xl p-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-4">
              <div className="text-sm text-[#8F8F8F] tracking-wide uppercase">
                Payouts
              </div>
              <div className="text-4xl font-semibold text-[#111111]">$120</div>
              <div className="text-[#8F8F8F]">Available for withdrawal</div>
              <div className="text-sm text-[#8F8F8F]">
                Minimum withdrawal amount:{" "}
                <span className="font-medium">$50.00</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-[#8F8F8F] tracking-wide uppercase">
                  Last Payout Date
                </div>
                <div className="text-2xl font-semibold text-[#111111] mt-2">
                  20 Sep 2025
                </div>
              </div>
              <div className="text-sm text-[#8F8F8F]">
                Processing time:{" "}
                <span className="font-medium">3-5 business days</span>
              </div>
              <button
                type="button"
                className="w-full px-4 py-3 rounded-2xl text-white font-medium bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] shadow-md transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-400"
              >
                Request Payout
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AffiliateMainSection;
