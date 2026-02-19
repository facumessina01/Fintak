import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Concepto from "@/components/Concepto";
import Episodios from "@/components/Episodios";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Concepto />
        <Episodios />
      </main>
      <Footer />
    </>
  );
}
