'use client'
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export {};


import Stats from "../components/Stats";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import AiFeatures from "../components/AiFeatures";
import FinalCTA from "../components/FinalCTA";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonial";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
// import AboutUs from "../components/about";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <AiFeatures />
      {/* <AboutUs /> */}
      <Testimonials />
      <FinalCTA />
      <Footer />
    </>
  );
}
