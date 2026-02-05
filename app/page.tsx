import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import FAQ from "@/components/FAQ";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import { CalxApp, SettingsPanel } from "@/components/calx";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* App Preview Section */}
        <section className="pt-8 pb-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                See it in action
              </h2>
              <p className="text-[#888] text-lg">
                A full calendar experience, right from your menu bar.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
              {/* Calx App Preview */}
              <div className="flex flex-col items-center">
                <CalxApp />
                <p className="mt-4 text-sm text-[#666]">Menu Bar Popover</p>
              </div>
            </div>
          </div>
        </section>

        <Features />
        <FAQ />
        <Download />
      </main>
      <Footer />
    </>
  );
}
