export default function ProductCard({name, price, category, badge, onAddToCart}) {
    return (
        <div className="bg-[#13161f] border border-white/10 rounded-xl p-5">
            <h3 className="text-xs text-emerald-400 uppercase">{category}</h3>
            <h2 className="text-lg font-semibold mt-1">{name}</h2>
            <p className="text-grey-400 mt-2">${price}</p>
            <button className="mt-4 w-fill bg-white/10 hover:bg-ermerald-500 hover:text-black text-white font-medium py-2 rounded-lg transition" onClick={onAddToCart}>
                Add to Cart
            </button>
        </div>
    )
}