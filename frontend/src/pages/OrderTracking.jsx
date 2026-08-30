import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getOrder, trackOrder } from "../api/api";
import { subscribeToOrder } from "../api/socket";
import { CheckCircle2 } from "lucide-react";

const STEPS = ["BOOKED", "CONFIRMED", "OUT_FOR_DELIVERY", "DELIVERED"];
const LABELS = {
  BOOKED: "Order Booked",
  CONFIRMED: "Confirmed",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const OrderTracking = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const [phoneInput, setPhoneInput] = useState(searchParams.get("phone") || "");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [needsPhone, setNeedsPhone] = useState(false);

  const loadOrder = async (phone) => {
    setError("");
    try {
      const data = phone ? await trackOrder(id, phone) : await getOrder(id);
      setOrder(data);
      setNeedsPhone(false);
    } catch (err) {
      setNeedsPhone(true);
      setError("Enter the phone number used at checkout to view this order.");
    }
  };

  useEffect(() => {
    loadOrder(searchParams.get("phone"));
  }, [id]);

  useEffect(() => {
    if (!order) return;
    const unsubscribe = subscribeToOrder(order.id, (update) => {
      setOrder((prev) => ({ ...prev, status: update.status }));
    });
    return unsubscribe;
  }, [order?.id]);

  if (needsPhone) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-xl font-bold mb-4">Track your order</h1>
        <p className="text-sm text-gray-600 mb-4">Order #{id}</p>
        <input
          value={phoneInput}
          onChange={(e) => setPhoneInput(e.target.value)}
          placeholder="Phone number used at checkout"
          className="w-full border rounded-lg px-4 py-2.5 mb-3 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <button
          onClick={() => loadOrder(phoneInput)}
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-2.5 rounded-lg transition"
        >
          View order
        </button>
      </div>
    );
  }

  if (!order) return <p className="text-center text-gray-500 py-16">Loading order...</p>;

  const currentIndex = STEPS.indexOf(order.status);

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-1">Order #{order.id}</h1>
      <p className="text-gray-600 mb-8">{order.deliveryAddress}</p>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        {STEPS.map((step, i) => {
          const done = i <= currentIndex;
          return (
            <div key={step} className="flex items-start gap-3 pb-6 last:pb-0 relative">
              {i < STEPS.length - 1 && (
                <span className={`absolute left-[11px] top-6 w-0.5 h-full ${done ? "bg-brand-500" : "bg-gray-200"}`} />
              )}
              <span className={`z-10 ${done ? "text-brand-500" : "text-gray-300"}`}>
                <CheckCircle2 className="w-6 h-6" fill={done ? "currentColor" : "none"} />
              </span>
              <span className={`font-medium ${done ? "text-gray-900" : "text-gray-400"}`}>
                {LABELS[step]}
              </span>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-semibold mb-3">Items</h2>
        {order.items?.map((item) => (
          <div key={item.id} className="flex justify-between text-sm py-1">
            <span>{item.productName} × {item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <div className="flex justify-between font-bold pt-3 mt-3 border-t">
          <span>Total</span>
          <span>₹{order.totalAmount}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
