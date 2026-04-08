export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-black text-white px-4 py-16 sm:py-20 md:py-28">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
          Build Powerful Digital Products with
          <span className="block text-gray-300 mt-1">EliteCodeSolutions</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-xs sm:text-sm md:text-lg text-gray-400 max-w-xl mx-auto">
          We create modern websites and mobile apps using the latest
          technologies to help your business grow faster.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => scrollToSection("pricing")}
            className="bg-white text-black px-5 py-2 rounded-lg text-sm sm:text-base hover:opacity-90"
          >
            Get Started
          </button>

          <button
            onClick={() => scrollToSection("projects")}
            className="border border-white px-5 py-2 rounded-lg text-sm sm:text-base hover:bg-white hover:text-black transition"
          >
            View Projects
          </button>
        </div>
        <p className="mt-6 text-sm sm:text-base text-gray-400 italic">
          Don't worry about budget —
          <span className="text-green-400 font-semibold">
            {" "}
            0% interest with EMI available
          </span>
          . Get your website delivered
          <span className="text-blue-400 font-semibold"> fast</span> and
          <span className="text-red-400 font-semibold"> hassle-free</span>.
        </p>
      </div>
    </section>
  );
}
