import React, { useEffect, useState } from "react";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import ShoesDetails from "./components/ShoesDetails";
import Footer from "./components/Footer";
import NewDrops from "./components/NewDrops";
import FaqSection from "./components/FaqSection";
import CartDrawer from "./components/CartDrawer";

const App = () => {
  const [loading, setLoading] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.sessionStorage.getItem("nike_loader_seen");
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window === "undefined") return [];

    try {
      const cached = window.localStorage.getItem("nike_cart_items");
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });

  const handleLoaderComplete = () => {
    setLoading(false);

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("nike_loader_seen", "true");
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("nike_cart_items", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });

    setIsCartOpen(true);
  };

  const updateCartQuantity = (itemId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === itemId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}
      <div className={`min-h-screen w-screen overflow-x-hidden relative ${!loading ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-0 left-0 right-0 px-4 md:px-10 py-4 md:py-5 z-50">
          <Navbar
            isLoaded={!loading}
            cartCount={cartCount}
            onOpenCart={() => setIsCartOpen(true)}
          />
        </div>
        {/* Hero Section - Background */}
        <HeroSection isLoaded={!loading} onAddToCart={addToCart} />
        <ShoesDetails/>
        <NewDrops onAddToCart={addToCart} />
        <FaqSection />
        <Footer/>
      </div>
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQuantity}
        onRemove={removeFromCart}
      />
    </>
  );
};

export default App;
