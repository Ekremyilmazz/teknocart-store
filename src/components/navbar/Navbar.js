"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import ShoppingBagIcon from "@heroicons/react/24/outline/ShoppingBagIcon";
import Bars3Icon from "@heroicons/react/24/outline/Bars3Icon";
import XMarkIcon from "@heroicons/react/24/outline/XMarkIcon";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const updateCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  };

  useEffect(() => {
    updateCart();
    window.addEventListener("cartUpdated", updateCart);

    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.name) setUser(data);
        if (!sessionStorage.getItem("welcomeShown")) {
          toast.success(`Welcome, ${data.name}!`);
          sessionStorage.setItem("welcomeShown", "true");
        }
      });

    return () => window.removeEventListener("cartUpdated", updateCart);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    sessionStorage.removeItem("welcomeShown");
    setMenuOpen(false);
    router.push("/store");
    toast.success("Logged out successfully!");
  };

  return (
    <nav className="p-4 border-2 m-6 rounded-2xl">
      <div className="flex justify-between items-center">
        <Link href="/store" className="group font-bold text-xl text-green-900">
          <span className="group-hover:text-green-600 transition-colors duration-300">
            TEKNOCAR
          </span>
          <span className="text-green-600 group-hover:text-green-900 transition-colors duration-300">
            T
          </span>
        </Link>

        <div className="hidden md:flex flex-row gap-6">
          <Link
            href="/store"
            className="relative hover:text-green-600 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all after:duration-300 hover:after:w-full"
          >
            Shop
          </Link>
          <Link
            href="/store/track-order"
            className="relative hover:text-green-600 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all after:duration-300 hover:after:w-full"
          >
            Track Order
          </Link>
        </div>

        <div className="hidden md:flex flex-row gap-6 items-center">
          <Link href="/store/cart" className="relative inline-block">
            <ShoppingBagIcon className="h-6 w-6 text-green-900" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-900 text-xs text-white rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-green-900 font-medium">{user.name}</span>
              <button onClick={handleLogout} className="hover:text-green-600">
                Logout
              </button>
            </div>
          ) : (
            <Link href="/store/login" className="hover:text-green-600">
              Login
            </Link>
          )}
        </div>
        {/* Mobile Right */}
        <div className="flex md:hidden items-center gap-4">
          {user && (
            <div className="w-7 h-7 rounded-full bg-green-900 text-white flex items-center justify-center text-sm font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          <Link href="/store/cart" className="relative inline-block">
            <ShoppingBagIcon className="h-6 w-6 text-green-900" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-900 text-xs text-white rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 border-t pt-4">
          <Link
            href="/store"
            onClick={() => setMenuOpen(false)}
            className="hover:text-green-600"
          >
            Shop
          </Link>
          <Link
            href="/store/track-order"
            onClick={() => setMenuOpen(false)}
            className="hover:text-green-600"
          >
            Track Order
          </Link>
          {user ? (
            <>
              <button
                onClick={handleLogout}
                className="text-left hover:text-green-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/store/login"
              onClick={() => setMenuOpen(false)}
              className="hover:text-green-600"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
