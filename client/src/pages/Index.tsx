import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import RealWorldUsage from "@/components/RealWorldUsage";
import WhatWeDo from "@/components/WhatWeDo";
import WhyClientsLoveUs from "@/components/WhyClientsLoveUs";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="w-full">
      <Navbar />
      <HeroSection />
      <ProductShowcase />
      <WhatWeDo />
      <RealWorldUsage />
      <WhyClientsLoveUs />
      <Testimonials />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;