import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "EliteCodeSolutions built NJV Travels’ booking and money management platform. Delivered professionally, on time, and with excellent support.",
      client: "NJV Travels",
      project: "Booking & Money Management App",
    },
    {
      quote: "TGM Nursing Institute website with admin panel for student management was developed efficiently. The site is clean, easy to use, and perfect for their needs.",
      client: "TGM Nursing Institute",
      project: "Static Website with Admin Panel",
    },
    {
      quote: "Chennai Ramadan app helps people find sehri locations, both paid and free. The app is intuitive and serves the community meaningfully.",
      client: "Chennai Ramadan",
      project: "Sehri Finder App",
    },
  ];

  return (
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          What Our Clients Say
        </h2>
        <p className="text-gray-500 mb-8 text-xs sm:text-sm">
          Real feedback from projects we delivered with care and precision
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative bg-white/70 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform transition duration-300"
            >
              {/* Quote Icon */}
              <FaQuoteLeft className="text-3xl sm:text-4xl text-gray-200 opacity-20 absolute -top-3 left-3" />

              {/* Quote */}
              <p className="text-gray-800 text-xs sm:text-sm italic mt-3">
                "{t.quote}"
              </p>

              {/* Client Info */}
              <div className="mt-4 border-t border-gray-300 pt-2 text-left">
                <h4 className="font-semibold text-sm sm:text-base text-gray-900">{t.client}</h4>
                <p className="text-[9px] sm:text-xs text-gray-500">{t.project}</p>
              </div>

              {/* Decorative Circles */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-green-100/30 rounded-full blur-lg"></div>
              <div className="absolute -bottom-3 -left-3 w-12 h-12 bg-blue-100/20 rounded-full blur-xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}