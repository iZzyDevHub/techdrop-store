"use client";
import { useState } from "react";

export default function ProductCard({name, price, category, badge, stock, onAddToCart}) {

    const [isAdded, setIsAdded] = useState(false);
    const isOutOfStock = stock === 0;
    const handleAdd = () => {
        onAddToCart();
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1000);
    };

    return (
        <div className="bg-[#13161f] border border-white/10 rounded-xl p-5">
            {badge && (
                <span className="inline-block mb-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    {badge}
                </span>
            )}
            <h3 className="text-xs text-emerald-400 uppercase">{category}</h3>
            <h2 className="text-lg font-semibold mt-1">{name}</h2>
            <p className="text-grey-400 mt-2">${price}</p>
            <button 
                onClick={handleAdd}
                disabled={isOutOfStock}
                className={`w-full py-2 rounded-lg text-sm font-semibold transition ${
                isOutOfStock
                ? "bg-white/5 text-gray-500 cursor-not-allowed"
                : isAdded
                ? "bg-emerald-500 text-black"
                : "bg-white/10 text-white hover:bg-emerald-500 hover:text-black"
            }`}
            >
                {isOutOfStock ? "Out of Stock" : isAdded ? "Added!" : "Add to Cart"}
            </button>
        </div>
    )
}