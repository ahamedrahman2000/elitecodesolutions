import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero"; 
import Pricing from "../components/Pricing"; 
import Projects from "../components/Projects";
import Services from "../components/Services";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs";

export default function Home() {
  const phoneNumber = "919884680243"; // country code + number
  const message = "Hi, I'm interested in your services";

  return (
    <div>
     
      <Hero />
      <Stats />
      <WhyChooseUs />
      <Services />  
      <Projects />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer/>
      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 z-50 group"
      >
        <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition">
          {/* Icon */}
          <span className="text-lg">💬</span>

          {/* Text (hidden on small screens) */}
          <span className="hidden sm:block text-sm font-medium">
            Chat with us
          </span>
        </div>
      </a>
    </div>
  );
}
