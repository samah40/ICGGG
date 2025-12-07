import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, CreditCard, FileText } from "lucide-react";

interface OrderSummary {
  influencerName: string;
  campaignName: string;
  request: string;
  duration: string;
  vatPercentage: number;
  orderAmount: number;
}

interface CheckoutPageProps {
  orderSummary?: OrderSummary;
  onPlaceOrder?: (paymentData: any) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({
  orderSummary = {
    influencerName: "XXXXXX",
    campaignName: "XXXXX",
    request: "XXXXX",
    duration: "XXXXX",
    vatPercentage: 20,
    orderAmount: 100,
  },
  onPlaceOrder,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<"paypal" | "credit">(
    "credit",
  );
  const [cardOwner, setCardOwner] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");

  const vatAmount =
    (orderSummary.orderAmount * orderSummary.vatPercentage) / 100;
  const totalAmount = orderSummary.orderAmount + vatAmount;

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "");
    const formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
    setCardNumber(formattedValue.slice(0, 19)); // Max 16 digits + 3 spaces
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setCvv(value.slice(0, 3));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const paymentData = {
      paymentMethod,
      cardOwner,
      cardNumber,
      cvv,
      expMonth,
      expYear,
    };

    if (onPlaceOrder) {
      onPlaceOrder(paymentData);
    }
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-gray-900">
            Home
          </Link>
          <span>/</span>
          <Link to="/marketplace" className="hover:text-gray-900">
            Influencer Marketplace
          </Link>
          <span>/</span>
          <Link to="/requests" className="hover:text-gray-900">
            Requests
          </Link>
          <span>/</span>
          <span className="text-gray-900">Checkout</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 ">
          <div className="flex gap-2 items-center">
            <button onClick={() => navigate(-1)}>
              <ChevronLeft className="w-6 text-gray-900 h-6" />
            </button>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Place Order
            </h1>
          </div>
          <p className="text-gray-600">
            Please proceed with the payment to start the campaign.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handlePlaceOrder}
              className="bg-white rounded-2xl shadow-sm p-6 sm:p-8"
            >
              {/* Payment Method Selection */}
              <div className="space-y-4 mb-8">
                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={() => setPaymentMethod("paypal")}
                    className="w-4 h-4 text-pink-500 focus:ring-pink-500"
                  />
                  <span className="text-gray-700 font-medium">
                    Pay with Paypal
                  </span>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-pink-500 rounded-lg cursor-pointer bg-pink-50 transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit"
                    checked={paymentMethod === "credit"}
                    onChange={() => setPaymentMethod("credit")}
                    className="w-4 h-4 text-pink-500 focus:ring-pink-500"
                  />
                  <span className="text-gray-700 font-medium flex-1">
                    Pay with Credit card
                  </span>
                  <div className="flex items-center gap-2">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png"
                      alt="Visa"
                      className="h-6"
                    />
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png"
                      alt="Mastercard"
                      className="h-6"
                    />
                  </div>
                </label>
              </div>

              {/* Card Details */}
              {paymentMethod === "credit" && (
                <div className="space-y-6">
                  {/* Card Owner */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Owner
                    </label>
                    <input
                      type="text"
                      value={cardOwner}
                      onChange={(e) => setCardOwner(e.target.value)}
                      placeholder="Card owner name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900"
                      required
                    />
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Card number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="1 2 3 4  _ _ _ _  _ _ _ _  _ _ _ _"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900 font-mono"
                      required
                    />
                  </div>

                  {/* CCV and Exp Date */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                        CCV
                        <span className="text-gray-400 text-sm">ⓘ</span>
                      </label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={handleCvvChange}
                        placeholder="_ _ _"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900 font-mono"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Exp Date
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={expMonth}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            if (parseInt(value) <= 12) {
                              setExpMonth(value.slice(0, 2));
                            }
                          }}
                          placeholder="MM"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900 text-center font-mono"
                          required
                        />
                        <span className="text-gray-400">/</span>
                        <input
                          type="text"
                          value={expYear}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            setExpYear(value.slice(0, 2));
                          }}
                          placeholder="YY"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-900 text-center font-mono"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Place Order Button */}
              <button
                type="submit"
                className="w-full mt-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Place order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-pink-400 via-pink-300 to-orange-200 rounded-3xl p-1 shadow-lg sticky top-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden">
                {/* Summary Header */}
                <div className="bg-gradient-to-r from-pink-500 to-orange-500 p-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Order summary
                  </h2>
                  <div className="space-y-3 text-white">
                    <div className="flex justify-between items-center">
                      <span className="text-white/90">Name of influencer</span>
                      <span className="font-semibold">
                        {orderSummary.influencerName}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/90">Name of campain</span>
                      <span className="font-semibold">
                        {orderSummary.campaignName}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/90">Request</span>
                      <span className="font-semibold">
                        {orderSummary.request}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/90">Duration</span>
                      <span className="font-semibold">
                        {orderSummary.duration}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-white/20">
                      <span className="text-white/90">Value Added Tax</span>
                      <span className="font-semibold text-xl">
                        {orderSummary.vatPercentage}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/90">VAT Amount</span>
                      <span className="font-semibold text-xl">
                        {vatAmount}$
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-3">
                      <span className="text-white/90">Order Amount</span>
                      <span className="font-semibold text-xl">
                        {orderSummary.orderAmount}$
                      </span>
                    </div>
                  </div>
                </div>

                {/* Total Section */}
                <div className="bg-gradient-to-br from-pink-200/80 to-orange-100/80 backdrop-blur-sm p-6 border-t-4 border-dashed border-white/50">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-700 font-medium mb-1">Total</p>
                      <p className="text-4xl font-bold text-gray-900">
                        ${totalAmount}
                      </p>
                    </div>
                    <div className="bg-gray-800 text-white p-4 rounded-xl">
                      <FileText className="w-8 h-8" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
