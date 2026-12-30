export default function Navbar({ cartCount, onOpenCart, wishlistCount, onOpenWishlist }) {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-white/10 bg-[#0b0d12] text-white">
      <h1 className="text-xl font-bold tracking-tight">TechDrop.</h1>

      <div className="flex items-center gap-6 text-sm text-gray-300">
        <a href="#" className="hover:text-white transition">Shop</a>
          <div className="flex items-center gap-4">
           
          {wishlistCount > 0 && (
            <button 
              onClick={onOpenWishlist}
              className="text-sm text-gray-300 hover:text-white transition"
            >
              Wishlist ({wishlistCount})
            </button>
          )}
            <button className="bg-emerald-500 text-black font-semibold px-4 py-1.5 rounded-lg" onClick={onOpenCart}>
              Cart ({cartCount})
            </button>
          </div>
      </div>
    </nav>
  );
}