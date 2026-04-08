import { FaWhatsapp, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 px-4 py-10">
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        {/* Brand */}
        <div>
          <h2 className="text-lg font-bold text-white">EliteCodeSolutions</h2>
          <p className="mt-3 text-xs sm:text-sm text-gray-400">
            We build modern websites & mobile apps to grow your business faster.
          </p>

          {/* EMI Highlight */}
          <p className="mt-3 text-xs">
            <span className="text-green-500 font-medium">EMI Available</span> •
            Zero Interest • Easy Payments
          </p>
        </div>

        {/* Quick Links + Services Combined */}
        <div className="grid grid-cols-2 gap-6">
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white">
                  Projects
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Services</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>Website Development</li>
              <li>Mobile App Development</li>
              <li>E-Commerce Solutions</li>
              <li>Website Maintenance</li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Contact</h3>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-200">
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-green-500 text-lg sm:text-xl" />
                <span className="font-medium">+91 9884680243</span>
              </div>
              <span className="  sm:inline">
                • Kallakurichi, Tamil Nadu
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FaEnvelope className="text-blue-400 text-xs" />
              <span>ahamedrahman2000@gmail.com</span>
            </div>

            <a
              href="https://wa.me/919884680243"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white"
            >
              <FaWhatsapp className="text-green-500" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-[10px] sm:text-xs text-gray-500">
        © {new Date().getFullYear()} EliteCodeSolutions. All rights reserved.
      </div>
    </footer>
  );
}
