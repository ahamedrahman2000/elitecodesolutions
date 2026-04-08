export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Modern and responsive websites using React & Tailwind",
    },
    {
      title: "Mobile Apps",
      desc: "Cross-platform apps with Flutter & React Native",
    },
    {
      title: "UI/UX Design",
      desc: "Clean and user-friendly interface design",
    },
    {
      title: "Backend Development",
      desc: "Secure APIs using Node.js & Express",
    },
    {
      title: "Authentication",
      desc: "JWT-based secure login systems",
    },
    {
      title: "Deployment",
      desc: "Fast and reliable hosting with Netlify & more",
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-6">
          Our Services
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-gray-50 p-4 sm:p-5 rounded-xl text-left hover:shadow-md transition"
            >
              <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-1">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}