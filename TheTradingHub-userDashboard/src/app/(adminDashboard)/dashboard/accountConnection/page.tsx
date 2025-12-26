
'use client';
import Footer from "@/components/dashboard/footer/Footer";
import HeaderBar from "@/components/dashboard/headbar/Headbar";
import { RequestForm } from "@/components/dashboard/requestForm/RequestForm";
import React, { useState } from "react";
import bgImage from "@/assets/group3.png";

const DashbaordPage = () => {

 const [open, setOpen] = useState(false);
  return <div 
      className=" space-y-10 relative  bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >

      <HeaderBar open={open} setOpen={setOpen}></HeaderBar>
    <RequestForm></RequestForm>
    <Footer></Footer>
  
  </div>;
};

export default DashbaordPage;
