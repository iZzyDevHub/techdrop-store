import { useState } from "react";
export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  onRemoveItem, 
  onCheckout,
  onAdd,
  onDecrease,
  onClearCart,
 }) {

  const [promoInput, setPromoInput] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [receipt, setReceipt] = useState(null);

  if (!isOpen) return null;
  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const discount = discountApplied ? total * 0.1 : 0;
  const finalTotal = total - discount;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === "TECH10"){
      setDiscountApplied(true);
      setPromoError("");
    } else {
      setDiscountApplied(false);
      setPromoError("Invalid code. Try TECH10")
    }
  };

  const handleCheckoutClick = () => {
    if (cart.length === 0) return;

    const orderId = `#TD-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderId,
      items: [...cart],
      discount,
      finalTotal,
    });
  };

  const handleDone = () => {
    setReceipt(null);
    setPromoInput("");
    setDiscountApplied(false);
    setPromoError("");
    onCheckout();
  };

  const handleClear = () => {
    setPromoInput("");
    setDiscountApplied(false);
    setPromoError("");
    onClearCart();
  };

  const freeShippingGoal = 200;
  const remaining = Math.max(freeShippingGoal - total, 0);
  const progress = Math.min((total / freeShippingGoal) * 100, 100);


  if (receipt){
    return(
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-[#12161f] border border-white/10 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold text-emerald-400 mb-1">Order Confirmed!</h3>
          <p className="text-xs text-gray-400 mb-4">Order ID: {receipt.orderId}</p>

          <div className="space-y-2 border-y border-white/10 py-3 mb-4 text-sm">
            {receipt.items.map((item, i) => (
              <div key={i} className="flex justify-between">
                <span>{item.name} × {item.quantity}</span>
                <span>${(Number(item.price) * item.quantity).toFixed(2)}</span> 
              </div>
            ))}
          </div>

          {receipt.discount > 0 && (
            <div className="flex justify-between text-xs text-emerald-400 mb-2">
              <span>Promo (TECH10)</span>
              <span>-${receipt.discount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between font-bold text-base mb-5">
            <span>Total Paid</span>
            <span className="text-emerald-400">${receipt.finalTotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handleDone}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-2 rounded-lg transition"
          >
            Done
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
      
      <div className="w-full max-w-md bg-[#13161f] border-l border-white/10 p-6 flex flex-col justify-between text-white">
        
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <h3 className="text-lg font-semibold">Your Cart ({cart.length})</h3>
          <div className="flex items-center gap-3">
              {cart.length > 0 && (
                <button 
                  onClick={handleClear}
                  className="text-xs text-red-400 hover:text-red-300 transition"
                >
                  Clear
                </button>  
              )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl transition"
          >
            X
          </button>
        </div>

        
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

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => onDecrease(item.id)}
                      className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 text-white font-bold"
                    >
                      -
                    </button>
                    <span className="text-sm font-medium px-1">{item.quantity}</span>
                    <button
                      onClick={() => onAdd(item)}
                      disabled={item.quantity >= item.stock}
                      className={`w-7 h-7 rounded font-bold ${
                                item.quantity >= item.stock
                                  ? "bg-white/5 text-gray-500 cursor-not-allowed"
                                  : "bg-white/10 hover:bg-white/20 text-white"
                              }`}
                    >
                      +
                    </button>
                  </div>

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

        <div className="mb-4">
          <p className="text-xs text-gray-300 mb-1.5">
            {remaining === 0 
              ? "🎉 You unlocked Free Shipping!"
              : `Add $${remaining} more for Free Shipping`}
          </p>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${progress}%`}}
              />
          </div>
        </div>

        <div className="mb-4">
          <div className="flex gap-2">
            <input 
              type="text"
              placeholder="Promo code (TECH10)"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
            />
            <button 
              onClick={handleApplyPromo}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500 hover:text-black text-sm font-medium transition"
            >
              Apply  
            </button> 
          </div>
          {promoError && <p className="text-xs text-red-400 mt-1">{promoError}</p>}
          {discountApplied && (
            <p className="text-xs text-emerald-400 mt-1">10% discount applied! (-${discount.toFixed(2)})</p>
          )}
        </div>
        
        
        <div className="border-t border-white/10 pt-4">
          <div className="flex justify-between text-lg font-bold mb-4">
            <span>Total</span>
            <span className="text-emerald-400">${finalTotal.toFixed(2)}</span>
          </div>
          <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-2.5 rounded-lg transition" onClick={handleCheckoutClick} >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}