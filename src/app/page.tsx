import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="container">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
      </main>
      <Footer />
    </div>
  );
}
