export default function ProductCard({
  name,
  price,
  category,
  badge,
  stock,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <div className="relative bg-[#13161f] border border-white/10 rounded-xl p-5 flex flex-col justify-between">
      <button
        onClick={onToggleWishlist}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 transition active:scale-95"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={isWishlisted ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          className={`w-5 h-5 transition-colors ${
            isWishlisted
              ? "text-rose-500"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
          />
        </svg>
      </button>

      <div>
        {badge && (
          <span className="inline-block mb-3 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {badge}
          </span>
        )}
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          {category}
        </p>
        <h3 className="text-lg font-semibold text-white mt-1">{name}</h3>
      </div>

      <div className="mt-5">
        <p className="text-base font-medium text-white mb-3">${price}</p>
        <button
          onClick={onAddToCart}
          disabled={stock === 0}
          className={`w-full py-2.5 rounded-lg text-sm font-semibold transition ${
            stock === 0
              ? "bg-white/5 text-gray-500 cursor-not-allowed"
              : "bg-white/10 hover:bg-emerald-500 hover:text-black text-white"
          }`}
        >
          {stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}