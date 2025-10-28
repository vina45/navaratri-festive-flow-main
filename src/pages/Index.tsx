import Hero from "@/components/Hero";
import About from "@/components/About";
import NineDays from "@/components/NineDays";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <NineDays />
      <Gallery />
      <Footer />
    </main>
  );
};

export default Index;
