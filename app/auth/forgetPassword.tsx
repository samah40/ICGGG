import React, { useState, useRef } from "react";
import forgetPassword from "~/components/images/Forgot password-bro 3.png";
import { Link, useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";

export default function ForgetPassword() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const [error, setError] = useState<string>("");

  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const value = e.target.value;
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < otp.length - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    if (otp.some((v) => v === "")) {
      setError("Please enter the complete code");
      return;
    }

    navigate("/resetPassword");
  };

  return (
    <div className="relative min-h-screen bg-[#EFEFEF] flex flex-col md:flex-row">
      <Link to="/login">
        <div className="title text-gray-900 text-base md:text-xl px-3 py-2 rounded-lg m-5 bg-white font-semibold italic inline-flex gap-2 items-center">
          <ChevronLeft />
          <h1 className="text-gray-900">Back</h1>
        </div>
      </Link>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 w-full max-w-md text-center z-10 relative">
          <h2 className="text-xl md:text-2xl font-semibold mb-2 text-gray-900">
            Forget Password
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-4">
            Please check your email and enter the code we have sent
          </p>

          <div className="flex justify-center mb-4 gap-6">
            {otp.map((value, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={value}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                ref={(el) => {
                  if (el) {
                    inputsRef.current[i] = el;
                  }
                }}
                className="w-12 md:w-14 h-12 md:h-14 border border-gray-300 rounded-xl text-center text-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 bg-white"
              />
            ))}
          </div>

          {error && <p className="text-red-500 mb-2">{error}</p>}

          <div className="flex flex-col md:flex-row justify-between text-sm text-gray-600 mb-4 gap-2">
            <span>Time Remaining 1:54</span>
            <a href="#" className="text-black underline">
              Resend code?
            </a>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full mt-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] hover:scale-105 transition-transform duration-300 text-sm md:text-base"
          >
            Send
          </button>

          <p className="text-sm text-gray-600 mt-4">
            Don’t receive a message?{" "}
            <a href="#" className="underline text-black">
              Send again
            </a>
          </p>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-[#FF057C] to-[#FFAE3A] [clip-path:polygon(86%_0,100%_0,100%_100%,40%_100%)] hidden md:block"></div>

      <div className="absolute top-1/2 right-5 transform -translate-y-1/2 hidden md:flex">
        <img
          src={forgetPassword}
          alt="forgetPassword"
          className="w-48 md:w-[350px]"
        />
      </div>
    </div>
  );
}
