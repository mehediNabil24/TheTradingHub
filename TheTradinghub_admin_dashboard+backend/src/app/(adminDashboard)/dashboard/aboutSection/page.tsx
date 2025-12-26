



import AboutPageManager from "@/components/dashboard/homePage/aboutSection";
import ContactSection from "@/components/dashboard/homePage/contactSection";
import FaqSection from "@/components/dashboard/homePage/faqSection";
import HaloSection from "@/components/dashboard/homePage/haloSection";
import HeroSection from "@/components/dashboard/homePage/heroSection";
import PricingSection from "@/components/dashboard/homePage/pricingSection";
import ProductSection from "@/components/dashboard/homePage/products";
import WhySection from "@/components/dashboard/homePage/whySection";

import React from "react";

const DashbaordPage = () => {
  return <div>
    <HeroSection></HeroSection>
 <AboutPageManager></AboutPageManager>
 <HaloSection></HaloSection>
 <WhySection></WhySection>
 <ProductSection></ProductSection>
 <FaqSection></FaqSection>
 <ContactSection></ContactSection>
 <PricingSection></PricingSection>

 
  </div>;
};

export default DashbaordPage;
