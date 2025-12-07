import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Building2 } from "lucide-react"; // Example icons
import type { ShippingAddress } from "~/services/shippingAddress";

export const ShippingAddressForm = ({
  onClose,
  onSubmitAddress,
  defaultAddress, // <--- Add prop
}: {
  onClose: () => void;
  onSubmitAddress?: (address: ShippingAddress) => void;
  defaultAddress?: ShippingAddress | null; // <--- Add prop type
}) => {
  const navigate = useNavigate();
  // --- Set initial state from defaultAddress prop ---
  const [governorate, setGovernorate] = useState(
    defaultAddress?.governorate || "",
  );
  const [city, setCity] = useState(defaultAddress?.city || "");
  const [street, setStreet] = useState(defaultAddress?.street || "");
  const [phoneNumber, setPhoneNumber] = useState(
    defaultAddress?.phoneNumber || "",
  );
  const [addressType, setAddressType] = useState(
    defaultAddress?.addressType || "home",
  );
  const [errors, setErrors] = useState({
    governorate: "",
    city: "",
    street: "",
    phoneNumber: "",
  });

  // This useEffect ensures the form updates if the prop changes
  // (e.g., if data loads after component mounts)
  useEffect(() => {
    if (defaultAddress) {
      setGovernorate(defaultAddress.governorate);
      setCity(defaultAddress.city);
      setStreet(defaultAddress.street);
      setPhoneNumber(defaultAddress.phoneNumber);
      setAddressType(defaultAddress.addressType);
    }
  }, [defaultAddress]);

  const validateForm = () => {
    const newErrors = {
      governorate: "",
      city: "",
      street: "",
      phoneNumber: "",
    };

    let isValid = true;

    // Validate governorate
    if (!governorate.trim()) {
      newErrors.governorate = "Governorate is required";
      isValid = false;
    }

    // Validate city
    if (!city.trim()) {
      newErrors.city = "City is required";
      isValid = false;
    }

    // Validate street
    if (!street.trim()) {
      newErrors.street = "Street is required";
      isValid = false;
    }

    // Validate phone number
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10,11}$/.test(phoneNumber.trim())) {
      newErrors.phoneNumber = "Phone number must be 10-11 digits";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const address: ShippingAddress = {
      governorate,
      city,
      street,
      phoneNumber,
      addressType,
    };

    console.log("[v0] Shipping address submitted:", address);

    // Call the callback with the validated address if provided
    if (onSubmitAddress) {
      onSubmitAddress(address);
    }

    navigate("/requestOffer?tab=product-shipment");
  };

  return (
    <div>
      <h2 className="text-base font-semibold text-[#1F1F1EDE] mb-6">Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Governorate Dropdown */}
        <div className="relative">
          <label
            className={`flex items-center gap-3 px-4 py-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition ${
              errors.governorate ? "border-red-500" : "border-gray-300"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.6009 17.601C18.3332 16.8688 18.3332 15.6903 18.3332 13.3333C18.3332 10.9762 18.3332 9.79772 17.6009 9.06548M17.6009 17.601C16.8687 18.3333 15.6902 18.3333 13.3332 18.3333H6.6665C4.30948 18.3333 3.13097 18.3333 2.39874 17.601M17.6009 17.601C17.6009 17.601 17.6009 17.601 17.6009 17.601ZM17.6009 9.06548C16.8687 8.33325 15.6902 8.33325 13.3332 8.33325L6.6665 8.33325C4.30948 8.33325 3.13097 8.33325 2.39874 9.06549M17.6009 9.06548C17.6009 9.06548 17.6009 9.06548 17.6009 9.06548ZM2.39874 9.06549C1.6665 9.79772 1.6665 10.9762 1.6665 13.3333C1.6665 15.6903 1.6665 16.8688 2.39874 17.601M2.39874 9.06549C2.39874 9.06549 2.39874 9.06549 2.39874 9.06549ZM2.39874 17.601C2.39874 17.601 2.39874 17.601 2.39874 17.601Z"
                stroke="#1C1C1E"
                stroke-width="1.25"
              />
              <path
                d="M17.5 17.5001L2.5 9.16675"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
              />
              <path
                d="M2.9165 17.4999L9.99984 13.3333"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
              />
              <circle
                cx="14.1665"
                cy="4.16675"
                r="2.5"
                stroke="#1C1C1E"
                stroke-width="1.25"
              />
              <path
                d="M14.1665 10.8334L14.1665 6.66675"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
              />
            </svg>

            <select
              value={governorate}
              onChange={(e) => setGovernorate(e.target.value)}
              className="flex-1 bg-transparent text-xs outline-none text-[#1C1C1E]"
            >
              <option value="">Governorate</option>
              <option value="cairo">Cairo</option>
              <option value="giza">Giza</option>
              <option value="alexandria">Alexandria</option>
            </select>
          </label>
          {errors.governorate && (
            <p className="text-red-500 text-xs mt-1">{errors.governorate}</p>
          )}
        </div>

        {/* City Dropdown */}
        <div className="relative">
          <label
            className={`flex items-center gap-3 px-4 py-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition ${
              errors.city ? "border-red-500" : "border-gray-300"
            }`}
          >
            <Building2 className="w-5 h-5 text-gray-600" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 bg-transparent  text-xs outline-none text-[#1C1C1E]"
            >
              <option value="">City</option>
              <option value="downtown">Downtown</option>
              <option value="nasr-city">Nasr City</option>
              <option value="new-cairo">New Cairo</option>
            </select>
          </label>
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city}</p>
          )}
        </div>

        {/* Street Input */}
        <div>
          <label
            className={`flex items-center gap-3 px-4 py-3 border rounded-lg ${
              errors.street ? "border-red-500" : "border-gray-300"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.0002 1.66675H5.00016C4.07969 1.66675 3.3335 2.41294 3.3335 3.33341V16.6667C3.3335 17.5872 4.07969 18.3334 5.00016 18.3334H15.0002C15.9206 18.3334 16.6668 17.5872 16.6668 16.6667V3.33341C16.6668 2.41294 15.9206 1.66675 15.0002 1.66675Z"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M7.5 18.3333V15H12.5V18.3333"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6.6665 5H6.67484"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M13.3335 5H13.3418"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10 5H10.0083"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10 8.33325H10.0083"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10 11.6667H10.0083"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M13.3335 8.33325H13.3418"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M13.3335 11.6667H13.3418"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6.6665 8.33325H6.67484"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6.6665 11.6667H6.67484"
                stroke="#1C1C1E"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="Street"
              className="flex-1 bg-transparent outline-none  text-[#1C1C1E] placeholder-[#1C1C1E] placeholder:text-xs"
            />
          </label>
          {errors.street && (
            <p className="text-red-500 text-xs mt-1">{errors.street}</p>
          )}
        </div>

        {/* Phone Number Input */}
        <div>
          <label
            className={`flex items-center gap-3 px-4 py-3 border rounded-lg ${
              errors.phoneNumber ? "border-red-500" : "border-gray-300"
            }`}
          >
            <Phone className="w-5 h-5 text-gray-600" />
            <span className="flex items-center gap-2 text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={12}
                viewBox="0 0 36 36"
              >
                <path
                  fill="#141414"
                  d="M36 27a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4z"
                ></path>
                <path fill="#eee" d="M0 13h36v10H0z"></path>
                <path
                  fill="#ce1225"
                  d="M32 5H4a4 4 0 0 0-4 4v4h36V9a4 4 0 0 0-4-4"
                ></path>
                <path
                  fill="#bf9300"
                  d="M14.75 21.562s.016.25.234.375c0 0-.062.188.172.297s1.078.281 2.547.281s2.297-.156 2.516-.266c.219-.109.234-.359.234-.359s.234-.125.219-.281s-.328-.328-.328-.328s-.078-.203-.297-.281s-.922.344-2.266.281s-2.109-.266-2.359-.25s-.359.266-.359.266s-.282.125-.313.265"
                ></path>
                <path
                  fill="#eee"
                  d="M14.922 21.547c-.013.093.188.297.188.297s0 .234.203.297s1.031.219 2.375.203s2.297-.094 2.406-.188s.203-.297.203-.297s.219-.156.203-.281s-.328-.203-.328-.203s-.088-.188-.192-.266s-.776.312-2.214.312c-1.407 0-2.219-.344-2.359-.328s-.234.281-.234.281s-.235.064-.251.173"
                ></path>
                <path
                  fill="#bf9300"
                  d="M20.859 15.484s-.031-.734-.703-.641c-.672.094-.719.422-1.438.5l-.148.014a3.2 3.2 0 0 1-.196-1.014c0-.469.141-.672-.344-.906c-.484-.234-.578-.016-.578-.016s-.375-.188-.547-.047s-.078.5 0 .391s.391.203.391.203c.106.519-.195 1.081-.401 1.394c-.071-.007-.128-.01-.208-.019c-.719-.078-.766-.406-1.438-.5s-.703.641-.703.641l-.266 5.672l.547-.422l.003-.067l1.138-1.011l.19-.19l-.471 1.377s-.719-.047-.516.531c0 0 .109-.328.297-.266s.734.203.734.203l.188.297l.234-.219l.734-.031s.234.062.219.266a.45.45 0 0 0 .037-.283l.221-.015a.45.45 0 0 0 .034.299c-.016-.203.219-.266.219-.266l.734.031l.235.219l.188-.297s.546-.141.733-.203s.297.266.297.266c.203-.578-.516-.531-.516-.531l-.449-1.313l.126.126l1.138 1.011l.003.067l.547.422zm-3.107 3.438c-1.127-.696-1.22-2.453-1.22-2.453s.697-.036 1.203-.391c.456.405 1.234.359 1.234.359s-.053 1.764-1.217 2.485m2.576-3.656l-.953.906l-.16.064c-.164.006-.962.008-1.465-.439c-.625.438-1.484.469-1.484.469l-.133-.053l-1.055-.947l-.277.114c.012-.113.074-.367.418-.317c.564.081.797.391 1.391.453l.168.017l-.059.076c.092 0 .228-.027.328-.049l.113.011l-.051.178c.08-.024.196-.093.291-.154l.26.025l.059.082l.198-.099l.133-.013c.115.067.279.127.279.127l.031-.156c.141.094.375.094.375.094c-.027-.022-.054-.078-.082-.126l.144-.015c.594-.062.826-.372 1.391-.453c.344-.049.406.204.418.317z"
                ></path>
                <path
                  fill="#eee"
                  d="m17.375 18.891l-.563 2.14l-.937-.187l.969-2.75zm.699 0l.562 2.14l.938-.187l-.969-2.75z"
                ></path>
                <path
                  fill="#bf9300"
                  d="M16.766 16.641s.078.906.484 1.609v-1.812s-.266.156-.484.203m1.953.031s-.078.906-.484 1.609v-1.812c-.001 0 .265.156.484.203"
                ></path>
                <path
                  fill="#eee"
                  d="M16.953 13.578s.109-.109.422.109c.203.142.383.25.383.25s.128-.135.316-.104s.083.292.114.838c.031.547.25.781.25.781l-.266-.156l.016.172l-.297-.141l-.141.203l-.141-.219l-.228.139l-.069-.186l-.266.141s.391-.484.422-1.016c.009-.159-.031-.516-.031-.516s-.249-.311-.484-.295"
                ></path>
                <path
                  fill="#bf9300"
                  d="M15.547 21.656c-.179.107-.109.172 0 .219s.765.126 2.094.156c1.359.031 2.203-.125 2.312-.188c.109-.062.125-.172-.062-.203c-.188-.031-1.125.125-2.266.125c-1.406.001-2-.156-2.078-.109"
                ></path>
              </svg>
              <span className="text-xs font-light">+20</span>
            </span>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Phone number"
              className="flex-1 bg-transparent outline-none  text-[#1C1C1E] placeholder-[#1C1C1E] placeholder:text-xs"
            />
          </label>
          {errors.phoneNumber && (
            <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
          )}
        </div>

        {/* Name of Address */}
        <div className="mt-6">
          <p className="text-sm font-medium text-[#1C1C1E] mb-3">
            Name of address
          </p>
          <div className="flex gap-3">
            {[
              {
                id: "other",
                label: "Other",
                icon: (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="m15.99 4.95l.53-.53zm3.082 3.086l-.531.53zM8.738 19.429l-.53.53zm-4.116-4.12l.53-.53zm12.945-.315l-.264-.702zm-1.917.72l.264.703zM8.332 8.383l-.704-.258zm.695-1.896l.704.258zm-3.182 4.188l.2.723zm1.457-.539l-.439-.609zm.374-.345l.57.487zm6.575 6.59l.491.568zm-.87 1.821l-.724-.199zm.536-1.454l-.61-.438zM2.718 12.755l-.75.005zm.212-.803l-.65-.374zm8.375 9.391l.001-.75zm.788-.208l-.371-.652zm-.396-19.099l.162.732zM1.47 21.47a.75.75 0 0 0 1.062 1.06zm5.715-3.598a.75.75 0 0 0-1.061-1.06zM15.459 5.48l3.082 3.086l1.061-1.06L16.52 4.42zM9.269 18.9l-4.117-4.12l-1.06 1.06l4.116 4.12zm8.034-4.607l-1.917.72l.528 1.405l1.917-.72zM9.036 8.64l.695-1.896l-1.409-.516l-.694 1.896zm-2.992 2.756c.712-.196 1.253-.334 1.696-.652l-.877-1.218c-.172.125-.397.198-1.217.424zm1.584-3.272c-.293.8-.385 1.018-.523 1.18l1.142.973c.353-.415.535-.944.79-1.637zm.112 2.62q.281-.203.507-.467l-1.142-.973a1.4 1.4 0 0 1-.242.222zm7.646 4.268c-.689.26-1.214.445-1.626.801l.982 1.135c.16-.14.377-.233 1.172-.531zM14.104 18.4c.225-.819.298-1.043.422-1.216l-1.219-.875c-.317.443-.454.983-.65 1.693zm-.344-2.586q-.256.22-.453.495l1.22.875q.093-.132.215-.236zm-8.608-1.036c-.646-.647-1.084-1.087-1.368-1.444c-.286-.359-.315-.514-.316-.583l-1.5.009c.004.582.293 1.07.642 1.508c.35.44.861.95 1.481 1.57zm.494-4.828c-.846.234-1.542.424-2.063.634c-.52.208-1.012.49-1.302.994l1.3.748c.034-.06.136-.18.56-.35s1.022-.337 1.903-.58zm-2.178 2.8a.84.84 0 0 1 .112-.424l-1.3-.748a2.34 2.34 0 0 0-.312 1.182zm4.74 7.21c.624.624 1.137 1.139 1.578 1.49c.441.352.932.642 1.518.643l.002-1.5c-.07 0-.225-.029-.585-.316c-.36-.286-.802-.727-1.452-1.378zm4.45-1.958c-.245.888-.412 1.49-.583 1.917c-.172.428-.293.53-.353.564l.743 1.303c.509-.29.792-.786 1.002-1.309c.21-.524.402-1.225.637-2.077zm-1.354 4.091c.407 0 .807-.105 1.161-.307l-.743-1.303a.84.84 0 0 1-.416.11zm7.237-13.527c1.064 1.064 1.8 1.803 2.25 2.413c.444.598.495.917.441 1.167l1.466.317c.19-.878-.16-1.647-.701-2.377c-.534-.72-1.366-1.551-2.395-2.58zm-.71 7.13c1.361-.511 2.463-.923 3.246-1.358c.795-.44 1.431-.996 1.621-1.875l-1.466-.317c-.054.25-.232.52-.883.88c-.663.369-1.638.737-3.046 1.266zM16.52 4.42c-1.036-1.037-1.872-1.876-2.595-2.414c-.734-.544-1.508-.897-2.39-.702l.324 1.464c.25-.055.569-.005 1.171.443c.613.455 1.358 1.197 2.429 2.27zM9.73 6.744c.522-1.423.886-2.41 1.251-3.08c.36-.66.628-.84.878-.896l-.323-1.464c-.882.194-1.435.84-1.872 1.642c-.431.792-.837 1.906-1.342 3.282zM2.53 22.53l4.654-4.658l-1.061-1.06l-4.654 4.658z"
                    ></path>
                  </svg>
                ),
              },
              {
                id: "work",
                label: "Work",
                icon: (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M10.948 1.25h2.104c.899 0 1.648 0 2.242.08c.628.084 1.195.27 1.65.725c.456.456.642 1.023.726 1.65c.08.595.08 1.345.08 2.243V7.25c.577 0 1.065.005 1.469.046c.473.048.913.153 1.309.417c.3.201.558.459.759.76c.264.395.369.835.417 1.308c.046.452.046 1.011.046 1.68v9.789H22a.75.75 0 0 1 0 1.5H2a.75.75 0 0 1 0-1.5h.25v-9.788c0-.67 0-1.229.046-1.681c.048-.473.153-.913.417-1.309c.201-.3.459-.558.76-.759c.395-.264.835-.369 1.308-.417c.404-.041.892-.045 1.469-.046V5.948c0-.898 0-1.648.08-2.242c.084-.628.27-1.195.725-1.65c.456-.456 1.023-.642 1.65-.726c.595-.08 1.345-.08 2.243-.08M6.25 8.75c-.583 0-.994.005-1.317.038c-.355.036-.519.1-.627.173a1.3 1.3 0 0 0-.345.345c-.073.108-.137.272-.173.627c-.037.367-.038.85-.038 1.567v9.75h2.5zm1.5 12.5h3.5V19a.75.75 0 0 1 1.5 0v2.25h3.5V6c0-.964-.002-1.612-.067-2.095c-.062-.461-.169-.659-.3-.789s-.327-.237-.788-.3c-.483-.064-1.131-.066-2.095-.066h-2c-.964 0-1.612.002-2.095.067c-.461.062-.659.169-.789.3s-.237.327-.3.788C7.753 4.388 7.75 5.036 7.75 6zm10 0h2.5V11.5c0-.718 0-1.2-.038-1.567c-.036-.355-.1-.519-.173-.627a1.3 1.3 0 0 0-.344-.345c-.109-.073-.273-.137-.628-.173c-.323-.033-.734-.037-1.317-.038zM9.25 5a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4A.75.75 0 0 1 9.25 5m0 3a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4A.75.75 0 0 1 9.25 8m0 3a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75m0 3a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                ),
              },
              {
                id: "home",
                label: "Home",
                icon: (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="m21.66 10.25l-9-8a1 1 0 0 0-1.32 0l-9 8a1 1 0 0 0-.27 1.11A1 1 0 0 0 3 12h1v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9h1a1 1 0 0 0 .93-.64a1 1 0 0 0-.27-1.11M13 20h-2v-3a1 1 0 0 1 2 0Zm5 0h-3v-3a3 3 0 0 0-6 0v3H6v-8h12ZM5.63 10L12 4.34L18.37 10Z"
                    ></path>
                  </svg>
                ),
              },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setAddressType(option.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs transition ${
                  addressType === option.id
                    ? "bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white"
                    : "bg-gray-100 text-[#1C1C1E] hover:bg-gray-200"
                }`}
              >
                <span>{option.icon}</span>
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8 pt-4">
          <button
            type="submit"
            onClick={handleSubmit}
            className={`flex-1 bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition disabled:opacity-50`}
          >
            Add
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 bg-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
