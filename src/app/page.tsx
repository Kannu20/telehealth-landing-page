
import Stats from "../components/Stats";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import AiFeatures from "../components/AiFeatures";
import FinalCTA from "../components/FinalCTA";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonial";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <AiFeatures />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </>
  );
}
