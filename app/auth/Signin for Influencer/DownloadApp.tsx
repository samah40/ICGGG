import ScanId from "~/components/images/Device.png";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { useNavigate } from "react-router";

export default function DownloadApp() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-center p-6">
      <div className="w-50 mb-6">
        <img src={ScanId} alt="Scan ID" className="w-full object-contain" />
      </div>

      <h2 className="text-xl font-semibold mb-2">
        Download the App to Complete your Registration
      </h2>

      <p className="text-gray-600 max-w-md mb-6">
        For your security, ID verification must be completed through our
        official app. Please download it to continue.
      </p>

      <div className="flex gap-4 mb-6">
        <a
          href="#"
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:opacity-80 transition"
        >
          <SiApple className="text-white w-5 h-5" />
          <span>App Store</span>
        </a>

        <a
          href="#"
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:opacity-80 transition"
        >
          <SiGoogleplay className="text-green-400 w-5 h-5" />
          <span>Google Play</span>
        </a>
      </div>

      <p className="text-xl text-[#F98467] font-medium ">
        After installing, log in with the same account to upload your ID
      </p>
      <button
        onClick={() => navigate("/")}
        className="border-2  cursor-pointer border-black/50 text-black/50 font-semibold text-lg text-center px-4 py-2 rounded-xl flex gap-2 items-center justify-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={12}
          height={24}
          viewBox="0 0 12 24"
          className="rotate-180"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M10.157 12.711L4.5 18.368l-1.414-1.414l4.95-4.95l-4.95-4.95L4.5 5.64l5.657 5.657a1 1 0 0 1 0 1.414"
          ></path>
        </svg>
        Back to Home
      </button>
    </div>
  );
}
