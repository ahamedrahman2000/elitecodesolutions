export default function Stats() {
  const stats = [
    { number: "20+", label: "Projects Completed" },
    { number: "10+", label: "Happy Clients" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <section className="pb-5 px-4 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* Outer Glow Border */}
        <div className="p-[2px] rounded-2xl bg-gradient-to-r from-green-400 via-green-500 to-green-400">
          
          {/* Inner Content */}
          <div className="bg-black rounded-2xl py-6 grid grid-cols-3 text-center gap-4">
            {stats.map((s, i) => (
              <div key={i}>
                <h3 className="text-lg sm:text-2xl md:text-3xl font-bold">
                  {s.number}
                </h3>
                <p className="text-[10px] sm:text-sm text-gray-300">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}