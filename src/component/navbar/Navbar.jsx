import { menuData } from "../../data/menuData";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDropdown = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 hover:scale-105 transition"
        >
          🐾 VetyMed
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">

          {menuData.map((item, i) => (
            <li key={i} className="relative group">

              {!item.children ? (
                <Link
                  to={item.path}
                  className="hover:text-blue-600 transition"
                >
                  {item.name}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => toggleDropdown(i)}
                    className="flex items-center gap-1 hover:text-blue-600 transition"
                  >
                    {item.name}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        open === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`absolute top-10 left-0 w-56 bg-white rounded-xl shadow-xl border overflow-hidden transition-all duration-300 ${
                      open === i
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-3"
                    }`}
                  >
                    {item.children.map((child, idx) => (
                      <Link
                        key={idx}
                        to={child.path}
                        className="block px-4 py-3 hover:bg-blue-50 hover:text-blue-600 transition"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <ul className="px-6 pb-5 bg-white border-t">

          {menuData.map((item, i) => (
            <li key={i} className="border-b">

              {!item.children ? (
                <Link
                  to={item.path}
                  className="block py-4"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
              ) : (
                <>
                  <button
                    className="w-full py-4 flex justify-between items-center"
                    onClick={() => toggleDropdown(i)}
                  >
                    {item.name}

                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        open === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      open === i ? "max-h-60" : "max-h-0"
                    }`}
                  >
                    {item.children.map((child, idx) => (
                      <Link
                        key={idx}
                        to={child.path}
                        className="block py-3 pl-4 text-gray-600 hover:text-blue-600"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </li>
          ))}

        </ul>
      </div>
    </nav>
  );
}