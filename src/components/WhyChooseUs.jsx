import { FaBolt, FaMobileAlt, FaLock, FaHeadset, FaMoneyBillWave } from "react-icons/fa";

export default function WhyChooseUs() {
  const items = [
    {
      icon: <FaBolt />,
      title: "Fast Delivery",
      desc: "Quick and efficient project completion",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Friendly",
      desc: "Fully responsive on all devices",
    },
    {
      icon: <FaLock />,
      title: "Secure & Reliable",
      desc: "Safe and scalable solutions",
    },
    {
      icon: <FaHeadset />,
      title: "Support",
      desc: "We help you anytime you need",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "EMI Available",
      desc: "Pay in easy monthly installments",
      highlight: true,
    },
  ];

  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl transition hover:shadow-md ${
                item.highlight
                  ? "bg-black text-white scale-105 shadow-lg"
                  : "bg-gray-50"
              }`}
            >
              <div className="text-lg mb-2 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-xs sm:text-sm font-semibold">
                {item.title}
              </h3>

              <p
                className={`text-[10px] sm:text-xs ${
                  item.highlight ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {item.desc}
              </p>

              {/* Small badge */}
              {item.highlight && (
                <span className="mt-2 inline-block text-[9px] bg-green-500 text-white px-2 py-1 rounded-full">
                  Popular
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}