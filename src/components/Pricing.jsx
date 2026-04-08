export default function Pricing() {
  const phone = "919884680243";

  const plans = [
    {
      name: "Basic Website",
      oldPrice: "₹5000",
      price: "₹3500",
      emi: "₹1500/month",
      desc: "Perfect for small businesses",
      features: [
        "3-5 Pages",
        "Responsive Design",
        "Basic SEO",
        "Fast Delivery",
      ],
    },
    {
      name: "Business Website",
      oldPrice: "₹12000",
      price: "₹7000 - ₹12000",
      emi: "₹2000 - ₹3000/month",
      desc: "Best for growing businesses",
      features: [
        "Custom Design",
        "Admin Panel",
        "Authentication",
        "Database Integration",
      ],
      highlight: true,
    },
    {
      name: "E-Commerce",
      oldPrice: "₹15000",
      price: "₹10000 - ₹15000",
      emi: "₹3000 - ₹4000/month",
      desc: "Complete online store",
      features: [
        "Product Management",
        "Cart & Checkout",
        "Payment Integration",
        "Order System",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-2">
          Pricing Plans
        </h2>

        <p className="text-xs sm:text-sm text-gray-500 mb-6">
          Affordable pricing with flexible payment options
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative p-5 rounded-xl border transition hover:shadow-lg ${
                plan.highlight
                  ? "bg-black text-white scale-105 border-black"
                  : "bg-white"
              }`}
            >
              {/* Most Popular */}
              {plan.highlight && (
                <span className="absolute top-3 right-3 text-[10px] bg-white text-black px-2 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              {/* Offer */}
              <span className="text-[10px] bg-green-500 text-white px-2 py-1 rounded-full">
                Limited Offer
              </span>

              {/* Title */}
              <h3 className="mt-3 text-sm sm:text-base font-semibold">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-2">
                <span
                  className={`line-through text-xs mr-2 ${
                    plan.highlight ? "text-gray-300" : "text-gray-400"
                  }`}
                >
                  {plan.oldPrice}
                </span>

                <span className="text-lg sm:text-xl font-bold">
                  {plan.price}
                </span>
              </div>

              {/* EMI */}
              <p className="text-[11px] text-green-600 font-bold mt-1">
                or {plan.emi}
              </p>

              {/* Description */}
              <p
                className={`text-xs mt-2 ${
                  plan.highlight ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {plan.desc}
              </p>

              {/* Features */}
              <ul className="text-xs mt-3 space-y-1 text-center">
                {plan.features.map((f, idx) => (
                  <li key={idx}>✓ {f}</li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`https://wa.me/${phone}?text=${encodeURIComponent(
                  `Hi, I'm interested in your ${plan.name}`,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <button
                  className={`w-full mt-4 py-2 rounded-md text-sm font-medium ${
                    plan.highlight
                      ? "bg-white text-black"
                      : "bg-black text-white"
                  }`}
                >
                  Get Started
                </button>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="mt-6 text-xs sm:text-sm font-medium">
          <span className="text-green-600">Pay in parts</span>
          <span className="mx-2 text-gray-400">•</span>
          <span className="text-red-500">No stress</span>
          <span className="mx-2 text-gray-400">•</span>
          <span className="text-blue-500">Easy for small businesses</span>
        </p>
      </div>
    </section>
  );
}
