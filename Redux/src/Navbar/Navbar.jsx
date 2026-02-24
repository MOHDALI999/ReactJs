// Navbar.jsx
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";

export default function Navbar() {
    const selector = useSelector((state)=>state.cart.value);
    console.log(selector);
    
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
          ElectroShop
        </h1>

        {/* Cart Icon */}
        <div className="relative cursor-pointer hover:text-cyan-400 transition">
          <ShoppingCart size={28} />
          <span className="absolute -top-2 -right-2 bg-cyan-500 text-xs px-2 py-0.5 rounded-full">
            {selector}
          </span>
        </div>

      </div>
    </nav>
  );
}
