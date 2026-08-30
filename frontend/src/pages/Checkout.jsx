import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { bookOrder } from "../api/api";
import { clearCart } from "../redux/cartSlice";

const Checkout = () => {
  const { items } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ customerName: "", phone: "", deliveryAddress: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    if (!form.customerName || !form.phone || !form.deliveryAddress) {
      setError("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customerName: form.customerName,
        phone: form.phone,
        deliveryAddress: form.deliveryAddress,
        items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
      };
      const order = await bookOrder(payload);
      dispatch(clearCart());
      navigate(`/track/${order.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not book your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Book Your Order</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-xl shadow-sm p-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
          <input
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <p className="text-xs text-gray-500 mt-1">You'll use this with your order ID to track your delivery later.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Delivery address</label>
          <textarea
            name="deliveryAddress"
            value={form.deliveryAddress}
            onChange={handleChange}
            rows={3}
            placeholder="House no, street, area, city"
            className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="bg-brand-50 rounded-lg p-4">
          <div className="flex justify-between text-sm text-gray-700">
            <span>Items ({items.length})</span>
            <span>₹{total}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-700">
            <span>Delivery fee</span>
            <span>₹20</span>
          </div>
          <div className="flex justify-between font-bold mt-2 pt-2 border-t">
            <span>Total</span>
            <span>₹{total + 20}</span>
          </div>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
        >
          {submitting ? "Booking order..." : `Book Order · ₹${total + 20}`}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
