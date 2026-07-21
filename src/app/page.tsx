import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedBuilds from "@/components/FeaturedBuilds";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedBuilds />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
