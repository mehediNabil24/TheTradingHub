"use client";

import bgImage from "@/assets/middler.png";
import Navbar from "../shared/navbar copy/Navbar";
import ThankYouPage from "./ThankSection";


const ThankYou = () => {
  return (
    <div 
      className="relative min-h-screen  bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      {/* Optional overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Content */}
      <div className="relative z-10 scroll-smooth">
        <Navbar />
      <ThankYouPage></ThankYouPage>

      </div>
    </div>
  );
};

export default ThankYou;