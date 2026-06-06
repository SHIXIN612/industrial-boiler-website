import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import Stats from "@/sections/Stats";
import About from "@/sections/About";
import Products from "@/sections/Products";
import Technology from "@/sections/Technology";
import Applications from "@/sections/Applications";
import Service from "@/sections/Service";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Products />
      <Technology />
      <Applications />
      <Service />
      <Contact />
      <Footer />
    </main>
  );
}
