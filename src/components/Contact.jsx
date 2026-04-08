export default function Contact() {
  return (
    <section className="py-12 sm:py-16 px-4 bg-black text-white">
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4">
          Contact Us
        </h2>

        <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-6">
          Let’s build something amazing together
        </p>

        {/* Contact Info */}
        <div className="mb-6 space-y-1 text-xs sm:text-sm">
          <p>📞 9884680243</p>
          <p>📧 ahamedrahman2000@gmail.com</p>
        </div>

        {/* Form */}
        <div className="max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your Email"
            className="w-full mb-3 p-2 sm:p-3 rounded-md text-black text-sm"
          />

          <textarea
            placeholder="Your Message"
            rows="3"
            className="w-full mb-3 p-2 sm:p-3 rounded-md text-black text-sm"
          ></textarea>

          <button className="w-full bg-white text-black py-2 sm:py-3 rounded-md text-sm font-semibold hover:opacity-90">
            Send Message
          </button>
        </div>

      </div>
    </section>
  );
}