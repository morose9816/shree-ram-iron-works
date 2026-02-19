import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import About from "@/components/About";
import DealerEnquiry from "@/components/DealerEnquiry";
import ServiceSpare from "@/components/ServiceSpare";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Collection />
      <About />
      <DealerEnquiry />
      <ServiceSpare />
      <Footer />
    </div>
  );
}
