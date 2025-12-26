
'use client';
import HeaderBar from "@/components/dashboard/headbar/Headbar";

import bgImage from "@/assets/group4.png";

import React from "react";

import { useState } from "react";
import ThankYouPage from "@/components/dashboard/thankYou/Thankyou";

const DashbaordPage = () => {
  const [open, setOpen] = useState(false);
 return <div 
      className=" space-y-10 relative  bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
    <HeaderBar open={open} setOpen={setOpen}></HeaderBar>
   <ThankYouPage></ThankYouPage>
  
  </div>;
};

export default DashbaordPage;
