import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toast } from "react-toastify";
import { Plus } from "lucide-react";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`, { autoClose: 1200 });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden group">
      <div className="h-40 sm:h-48 overflow-hidden bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <p className="text-xs text-brand-500 font-semibold uppercase tracking-wide">{product.category}</p>
        <h3 className="font-semibold text-gray-800 mt-1 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{product.unitLabel}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
          <button
            onClick={handleAdd}
            className="bg-brand-500 hover:bg-brand-600 text-white rounded-full p-2 transition"
            aria-label="Add to cart"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
