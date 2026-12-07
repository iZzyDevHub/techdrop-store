export default function CartDrawer({isOpen, onClose, cart, onRemoveItem}){
    if(!isOpen) return null;
    const total = cart.reduce((sum, item)) => sum + Number(item.price), 0);

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
            <div className="w-full max-w-md bg-[#13161f] vorder-l border-white/10 p-6 flex flex-col justify-between text-white">
            <h3 className="flex justify-between items-center border-b border-white/10 pb-4">Your Cart ({cart.length})</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-xl transition">X</button>
            </div>
        </div>
                    

    )
}