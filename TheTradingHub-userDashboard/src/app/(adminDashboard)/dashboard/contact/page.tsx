
'use client';
import { ContactForm } from "@/components/dashboard/contactForm/ContactForm";
import Footer from "@/components/dashboard/footer/Footer";
import HeaderBar from "@/components/dashboard/headbar/Headbar";
import bgImage from "@/assets/group4.png";

import React, { useState } from "react";

const DashbaordPage = () => {
const [open, setOpen] = useState(false);
  return <div 
      className=" space-y-10 relative  bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >

      <HeaderBar open={open} setOpen={setOpen}></HeaderBar>
    <ContactForm></ContactForm>
    <Footer></Footer>
  
  </div>;
};

export default DashbaordPage;
