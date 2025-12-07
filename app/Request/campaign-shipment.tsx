import { Package } from "lucide-react";
import { useState } from "react";
import { ShippingAddressForm } from "~/components/campaign/ShippingAddressForm";

export default function CampaignShipment() {
  const [showShippingForm, setShowShippingForm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Product Shipment Section */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <Package className="w-6 h-6 text-gray-400" />
          <h3 className="text-lg font-bold text-gray-900">Product Shipment</h3>
        </div>

        <p className="text-gray-600 mb-6">
          If the contract includes sending a product, shipment details will be
          required.
        </p>

        <button
          onClick={() => setShowShippingForm(true)}
          className="bg-pink-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-pink-600 transition"
        >
          Add Shipping address
        </button>
      </div>
      {showShippingForm && (
        <ShippingAddressForm onClose={() => setShowShippingForm(false)} />
      )}
    </div>
  );
}
