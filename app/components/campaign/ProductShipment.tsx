import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../separateComponents/Modal";
import type { ShippingAddress } from "~/services/shippingAddress";

export const ProductShipment = ({
  onProductConfirmed,
  addressAdded,
  address,
  activeStep, // <--- Add prop
}: {
  onProductConfirmed: () => void;
  addressAdded: boolean;
  address: ShippingAddress | null;
  activeStep: number; // <--- Add prop type
}) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isEditDisabled = activeStep >= 3; // <--- Disable logic

  return (
    <div className="bg-[#FAFAF9] w-full p-8">
      {/* Product Shipment Section */}
      <div className="bg-white rounded-lg px-6 py-4 border border-gray-200 ">
        <div className="flex items-center gap-3 mb-4">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.2493 20.2865C10.3596 20.6857 10.7727 20.92 11.172 20.8097C11.5712 20.6994 11.8055 20.2863 11.6952 19.887L10.9722 20.0868L10.2493 20.2865ZM8.10256 9.69939L8.82548 9.49967L8.10256 9.69939ZM6.2716 7.89343L6.07108 8.61613V8.61613L6.2716 7.89343ZM4.20051 6.54048C3.80138 6.42974 3.38804 6.66354 3.2773 7.06267C3.16656 7.46181 3.40035 7.87514 3.79949 7.98588L4 7.26318L4.20051 6.54048ZM26.8553 20.7255C27.2562 20.6213 27.4967 20.2118 27.3926 19.8109C27.2884 19.41 26.8789 19.1695 26.478 19.2737L26.6667 19.9996L26.8553 20.7255ZM14.5609 23.1456L13.838 23.3453C14.2897 24.9802 13.2954 26.6911 11.5614 27.1417L11.75 27.8676L11.9387 28.5935C14.4459 27.9419 15.9686 25.4246 15.2838 22.9459L14.5609 23.1456ZM11.75 27.8676L11.5614 27.1417C9.81952 27.5944 8.05864 26.586 7.60437 24.9417L6.88145 25.1414L6.15853 25.3411C6.8407 27.8103 9.43931 29.2431 11.9387 28.5935L11.75 27.8676ZM6.88145 25.1414L7.60437 24.9417C7.15271 23.3068 8.14693 21.5959 9.88098 21.1453L9.69233 20.4194L9.50369 19.6935C6.99648 20.3451 5.47375 22.8624 6.15853 25.3411L6.88145 25.1414ZM9.69233 20.4194L9.88098 21.1453C11.6229 20.6926 13.3837 21.701 13.838 23.3453L14.5609 23.1456L15.2838 22.9459C14.6017 20.4767 12.0031 19.044 9.50369 19.6935L9.69233 20.4194ZM10.9722 20.0868L11.6952 19.887L8.82548 9.49967L8.10256 9.69939L7.37964 9.89911L10.2493 20.2865L10.9722 20.0868ZM6.2716 7.89343L6.47211 7.17073L4.20051 6.54048L4 7.26318L3.79949 7.98588L6.07108 8.61613L6.2716 7.89343ZM8.10256 9.69939L8.82548 9.49967C8.51212 8.36541 7.61274 7.4872 6.47211 7.17073L6.2716 7.89343L6.07108 8.61613C6.72043 8.79629 7.21113 9.28918 7.37964 9.89911L8.10256 9.69939ZM14.5609 23.1456L14.7496 23.8715L26.8553 20.7255L26.6667 19.9996L26.478 19.2737L14.3723 22.4197L14.5609 23.1456Z"
              fill="#1C1C1E"
            />
            <path
              d="M12.7537 11.6407C12.107 9.2999 11.7837 8.12952 12.3326 7.20749C12.8814 6.28546 14.0881 5.97186 16.5016 5.34465L19.0614 4.6794C21.4748 4.05219 22.6815 3.73859 23.6322 4.27093C24.5828 4.80326 24.9062 5.97364 25.5528 8.3144L26.2387 10.7972C26.8854 13.1379 27.2087 14.3083 26.6599 15.2303C26.111 16.1524 24.9043 16.466 22.4909 17.0932L19.9311 17.7584C17.5176 18.3856 16.3109 18.6992 15.3603 18.1669C14.4096 17.6346 14.0863 16.4642 13.4396 14.1234L12.7537 11.6407Z"
              stroke="#1C1C1E"
              stroke-width="1.5"
            />
          </svg>

          <h3 className="text-lg font-medium text-[#1C1C1E]">
            Product Shipment
          </h3>
        </div>
        <p className="text-[#01010199] font-normal text-sm mb-6">
          If the contract includes sending a product, shipment details will be
          required.
        </p>

        {!addressAdded ? (
          <button
            onClick={() => navigate("/shipping-address")}
            className="bg-gradient-to-br from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white font-semibold text-base py-2 px-4 rounded-lg transition"
          >
            Add Shipping address
          </button>
        ) : (
          <button
            onClick={() => navigate("/shipping-address")}
            disabled={isEditDisabled} // <--- Apply disabled state
            className={`
              font-semibold text-base px-10 py-4 rounded-lg border-[#B0B3B84D] transition
              ${
                isEditDisabled
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-200 text-gray-900 hover:bg-gray-300 hover:shadow-lg"
              }
            `}
          >
            Edit address
          </button>
        )}
      </div>

      {/* Show this block ONLY after address is added */}
      {addressAdded && address && (
        <div className="mt-5 p-6 rounded-xl bg-white ">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Shipping Address Details
          </h3>
          <div className="mb-6 space-y-2 text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
            <p>
              <span className="font-semibold">Governorate:</span>{" "}
              {address.governorate}
            </p>
            <p>
              <span className="font-semibold">City:</span> {address.city}
            </p>
            <p>
              <span className="font-semibold">Street:</span> {address.street}
            </p>
            <p>
              <span className="font-semibold">Phone:</span> +20{" "}
              {address.phoneNumber}
            </p>
            <p>
              <span className="font-semibold">Address Type:</span>{" "}
              {address.addressType.charAt(0).toUpperCase() +
                address.addressType.slice(1)}
            </p>
          </div>
          <p className="mb-5 font-medium text-gray-900 text-lg">
            If you have received the product, confirm from here.
          </p>
          <button
            onClick={() => {
              setIsModalOpen(true);
            }}
            disabled={isEditDisabled} // <--- Also disable confirm if already done
            className={`
              font-semibold text-base px-10 py-4 rounded-lg border-[#B0B3B84D] transition
              ${
                isEditDisabled
                  ? "bg-green-100 text-green-400 cursor-not-allowed"
                  : "bg-[#7ECAA580] text-[#32A071] hover:shadow-lg hover:bg-[#7ECAA5] hover:text-white"
              }
            `}
          >
            Confirm
          </button>
        </div>
      )}

      {/* Confirmation Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Confirm Product Shipment"
      >
        <p className="text-gray-900 text-lg font-medium px-4 pb-4">
          Are you sure you want to confirm the product shipment?
        </p>
        <div className="flex items-center space-x-4 justify-center ">
          <button
            onClick={() => {
              setIsModalOpen(false);
              onProductConfirmed();
            }}
            className="bg-[#7ECAA580] text-[#32A071] hover:shadow-lg hover:bg-[#7ECAA5] hover:text-white font-semibold text-base px-10 py-4 rounded-lg border-[#B0B3B84D] transition"
          >
            Confirm
          </button>
          <button
            onClick={() => setIsModalOpen(false)}
            className="bg-gray-200 text-gray-900 hover:bg-gray-300 hover:shadow-lg font-semibold text-base px-10 py-4 rounded-lg border-[#B0B3B84D] transition"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
};
