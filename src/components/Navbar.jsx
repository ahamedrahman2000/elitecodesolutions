import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-4 py-3 bg-black text-white shadow-sm">
        <h1 className="text-base sm:text-lg font-semibold tracking-wide">
          Elite Code Solutions
        </h1>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-6">
          <Link to="/" className="text-green-500 font-medium hover:text-green-400">Home</Link>
           <Link to="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
          <Link to="/services" className="text-green-500 font-medium hover:text-green-400">Services</Link>
          <Link to="/projects" className="text-green-500 font-medium hover:text-green-400">Projects</Link>
          <Link to="/contact" className="text-green-500 font-medium hover:text-green-400">Contact</Link>
          <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition">
            Get Started
          </button>
        </div>

        {/* HAMBURGER FOR MOBILE */}
        <button
          onClick={() => setOpen(true)}
          className="flex flex-col gap-1 md:hidden"
        >
          <span className="w-5 h-[2px] bg-white"></span>
          <span className="w-5 h-[2px] bg-white"></span>
          <span className="w-5 h-[2px] bg-white"></span>
        </button>
      </nav>

      {/* OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      ></div>

      {/* MOBILE MENU */}
   <div
  className={`fixed top-0 right-0 h-full w-64 bg-white/90 backdrop-blur-md z-50 transform transition-transform duration-300 md:hidden rounded-l-3xl shadow-xl ${
    open ? "translate-x-0" : "translate-x-full"
  }`}
>
  {/* Header */}
  <div className="flex justify-between items-center px-6 py-5 border-b border-gray-200">
    <h2 className="font-bold text-base text-gray-900">Menu</h2>
    <button
      onClick={() => setOpen(false)}
      className="text-gray-600 text-xl hover:text-gray-900 transition"
    >
      ✕
    </button>
  </div>

  {/* Links */}
  <div className="flex flex-col px-6 py-6 gap-5 text-sm">
    {[
      { name: "Home", link: "/" },
      { name: "Pricing", link: "/pricing" },
      { name: "Services", link: "/services" },
      { name: "Projects", link: "/projects" },
      { name: "Contact", link: "/contact" },
    ].map((item, idx) => (
      <Link
        key={idx}
        to={item.link}
        onClick={() => setOpen(false)}
        className="text-gray-800 font-medium hover:text-green-500 hover:translate-x-1 transition-transform"
      >
        {item.name}
      </Link>
    ))}
  </div>

  {/* CTA */}
  <div className="px-6 mt-auto mb-6">
    <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-2xl font-medium shadow-lg hover:scale-105 transition-transform">
      Get Started
    </button>
  </div>
</div>
    </>
  );
}