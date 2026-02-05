import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Settings from "@/components/Settings";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Features />
      <Settings />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
