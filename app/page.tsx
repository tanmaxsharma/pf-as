// import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
// import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[var(--cream)] overflow-hidden">
      {/* <Navbar /> */}
      <Hero />
      <Work />
      <About />
      <Services />
      <Testimonials />
      <FAQ />
      <Contact />
      {/* <Footer /> */}
    </main>
  );
}