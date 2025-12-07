const STORAGE_KEY = "shippingAddress";

export interface ShippingAddress {
  governorate: string;
  city: string;
  street: string;
  phoneNumber: string;
  addressType: string;
}

export const getShippingAddress = (): ShippingAddress | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const setShippingAddress = (address: ShippingAddress): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(address));
};

export const clearShippingAddress = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

