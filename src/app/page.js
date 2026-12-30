"use client";
import {useState, useEffect} from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [isLoaded, setIsLoaded] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("techdrop-cart");
    const savedWishlist = localStorage.getItem("techdrop-wishlist");
    if (savedCart) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCart(JSON.parse(savedCart));
    }
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("techdrop-cart", JSON.stringify(cart));
      localStorage.setItem("techdrop-wishlist", JSON.stringify(wishlist));
    }
  }, [cart, wishlist, isLoaded]);

  const products = [
    { id: 1, name: "Studio Headphones", price: "149", category: "Audio", badge: "Best Seller", stock: 5 },
    { id: 2, name: "Mechanical Keyboard", price: "120", category: "Peripherals", badge: "New", stock: 3 },
    { id: 3, name: "Wireless Gaming Mouse", price: "79", category: "Peripherals", stock: 0 },
    { id: 4, name: "4K USB-C Monitor", price: "349", category: "Displays", badge: "Low Stock", stock: 2 },
  ];

  const categories = ["All", "Audio", "Peripherals", "Displays", "Wishlist"];

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
      ? prev.filter((id) => id !== productId)
      : [...prev, productId]
    );
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || 
      (selectedCategory === "Wishlist"
        ? wishlist.includes(product.id)
        : product.category === selectedCategory
      );
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "low-to-high") return Number(a.price) - Number(b.price);
    if(sortBy === "high-to-low") return Number(b.price) - Number(a.price);
    return 0;
  })

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    const currentQty = existingItem ? existingItem.quantity : 0;

    if (currentQty >= product.stock) return;

    if (existingItem) {
      setCart(
        cart.map((item) => 
          item.id === product.id 
            ?{...item, quantity: item.quantity + 1}
            : item
      )
      );
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
  };

  const decreaseQuantity = (productId) => {
    setCart(
      cart
        .map((item) =>
          item.id === productId
            ? {...item, quantity: item.quantity - 1}
            : item
          )
          .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const handleCheckout = () => {
    setCart([]);
    setIsCartOpen(false);
    setOrderSuccess(true);
    setTimeout(() => setOrderSuccess(false), 4000);   }

  const clearCart = () => setCart([]);

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      <Navbar 
      cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
      wishlistCount = {wishlist.length}
      onOpenCart={() => setIsCartOpen(true)} 
      onOpenWishlist={() => setSelectedCategory("Wishlist")}
      />

      <main className="p-8">
        {orderSuccess && (
          <div className="mb-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium">
              Order placed! Thanks for shopping with TechDrop.
          </div>
        )}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Welcome to TechDrop</h2>
            <div className="flex flex-col sm:flex-row gap-3">
                  <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#13161f] border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 w-full md:w-64"
              />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#13161f] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-emerald-500 text-black font-semibold"
                  : "bg-[#13161f] text-gray-300 hover:text-white border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {sortedProducts.length === 0 ? (
         <div className="mt-8 space-y-3">
            <p className="text-gray-400 mt-8">No products match your search.</p>
            <button 
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="bg-emerald-500 text-black font-semibold px-4 py-2 rounded-lg text-sm hover:bg-emerald-400 transition">
              Clear Filters
            </button>
         </div>
         
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                badge={product.badge}
                stock={product.stock}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
                onAddToCart={() => addToCart(product)}
              />
            ))}
          </div>
        )}
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        onAdd={addToCart}
        onDecrease={decreaseQuantity}
        onClearCart={clearCart}
      />
    </div>
  );
}