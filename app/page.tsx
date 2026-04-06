import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Vision from "@/components/Vision";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import AegisReferralPortal from "@/components/portal";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Vision />
        <Contact />
      </main>
      <Footer />
      <BackToTop /> */}
      <AegisReferralPortal/>
    </div>
  );
}


