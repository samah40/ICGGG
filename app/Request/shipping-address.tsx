import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { ShippingAddressForm } from "~/components/campaign/ShippingAddressForm";
import { setShippingAddress } from "~/services/shippingAddress"; // You still use this for localStorage
import Header from "~/components/separateComponents/Header";
import { useCampaign } from "~/contexts/CampaignContext"; // <--- IMPORT

export default function ShippingAddressPage() {
  const navigate = useNavigate();
  const { saveShippingAddress, shippingAddress } = useCampaign(); // <--- USE CONTEXT

  const handleSubmit = (address: any) => {
    setShippingAddress(address); // This is your localStorage util
    saveShippingAddress(address); // <--- This saves to context
    navigate(-1); // <--- Go back to the previous page
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto md:px-4 py-8">
        {/* Back Button & Title */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)} // <--- Go back
            className="text-gray-400 hover:text-gray-600"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Shipping Address</h1>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-lg p-8 max-w-2xl mx-auto">
          <ShippingAddressForm
            onClose={() => navigate(-1)} // <--- Go back
            onSubmitAddress={handleSubmit}
            defaultAddress={shippingAddress} // <--- Pass existing address
          />
        </div>
      </main>
    </div>
  );
}
