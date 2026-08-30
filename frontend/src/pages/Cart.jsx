import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { increment, decrement } from "../redux/cartSlice";
import { Minus, Plus, ArrowRight } from "lucide-react";

const Cart = () => {
  const { items } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-brand-500 font-semibold hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 bg-white rounded-xl p-3 shadow-sm">
            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="font-medium text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500">₹{item.price} · {item.unitLabel}</p>
            </div>
            <div className="flex items-center gap-3 bg-brand-50 rounded-full px-3 py-1">
              <button onClick={() => dispatch(decrement(item.id))} className="text-brand-600">
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-semibold w-4 text-center">{item.quantity}</span>
              <button onClick={() => dispatch(increment(item.id))} className="text-brand-600">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="font-semibold w-16 text-right">₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-5 mt-6 shadow-sm">
        <div className="flex justify-between text-gray-600 mb-1">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>
        <div className="flex justify-between text-gray-600 mb-3">
          <span>Delivery fee</span>
          <span>₹20</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-3">
          <span>Total</span>
          <span>₹{total + 20}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full mt-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition"
        >
          Proceed to Book Order <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Cart;
