import AIChat from "./components/AIChat";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Trusted from "./components/Trusted";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#020617] text-white overflow-x-hidden">

      <Navbar />

      <Hero />

      <Trusted />

      <Stats />

      <Services />

      <Projects />

      <Technologies />

      <Testimonials />

      <CTA />

      <Contact />

      <Footer />

      <AIChat />

    </main>
  );
}