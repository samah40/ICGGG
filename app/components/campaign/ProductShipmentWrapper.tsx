import React from "react";
import { ProductShipment } from "./ProductShipment";
import { type ShippingAddress } from "~/services/shippingAddress";
import { useCampaign } from "~/contexts/CampaignContext"; // <--- IMPORT

export const ProductShipmentWrapper = ({
  onProductPicturesSubmit,
}: {
  onProductPicturesSubmit: () => void;
}) => {
  const {
    shippingAddress,
    activeStep, // <--- Get activeStep
  } = useCampaign();

  // This state manages the sub-flow within the "Product Shipment" tab
  // We can simplify this now
  const addressAdded = !!shippingAddress;

  const handleProductConfirmed = () => {
    // When product is confirmed, call the parent handler to navigate
    onProductPicturesSubmit();
  };

  return (
    <ProductShipment
      onProductConfirmed={handleProductConfirmed}
      addressAdded={addressAdded}
      address={shippingAddress}
      activeStep={activeStep} // <--- Pass step down
    />
  );
};
