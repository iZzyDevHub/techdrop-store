"use client";
import {useState} from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const products = [
    { id: 1, name: "Studio Headphones", price: "149", category: "Audio" },
    { id: 2, name: "Mechanical Keyboard", price: "120", category: "Peripherals" },
    { id: 3, name: "Wireless Gaming Mouse", price: "79", category: "Peripherals" },
    { id: 4, name: "4K USB-C Monitor", price: "349", category: "Displays" },
  ];

  const categories = ["All", "Audio", "Peripherals", "Displays"];

  const filteredProducts = products.filter((products) => {
    const matchesCategory = selectedCategory === "All" || products.category === selectedCategory;
    const matchedSearch = products.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchedSearch;
  });

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />
      <main className="p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Welcome to TechDrop</h2>
          <input />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              onAddToCart={() => setCart([...cart, product])}
            />
          ))}
        </div>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={removeFromCart}
      />

    </div>
  );
}