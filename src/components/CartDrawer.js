export default function CartDrawer({ isOpen, onClose, cart, onRemoveItem }) {
  if (!isOpen) return null;
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
      {/* Drawer Panel (wraps Header + Items + Footer) */}
      <div className="w-full max-w-md bg-[#13161f] border-l border-white/10 p-6 flex flex-col justify-between text-white">
        {/* 1. Header */}
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <h3 className="text-lg font-semibold">Your Cart ({cart.length})</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl transition"
          >
            X
          </button>
        </div>

        {/* 2. Items List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {cart.length === 0 ? (
            <p className="text-gray-400 text-sm">Your cart is empty.</p>
          ) : (
            cart.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-emerald-400 text-xs font-semibold">
                    ${item.price}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveItem(index)}
                  className="text-xs text-red-400 hover:text-red-300 transition"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* 3. Footer */}
        <div className="border-t border-white/10 pt-4">
          <div className="flex justify-between text-lg font-bold mb-4">
            <span>Total</span>
            <span className="text-emerald-400">${total}</span>
          </div>
          <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-2.5 rounded-lg transition">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}