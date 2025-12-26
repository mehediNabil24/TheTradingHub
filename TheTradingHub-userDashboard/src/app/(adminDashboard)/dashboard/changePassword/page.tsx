
'use client';
import HeaderBar from "@/components/dashboard/headbar/Headbar";
import ChangePasswordPage from "@/components/dashboard/password/Password";
import bgImage from "@/assets/group4.png";

import React from "react";

import { useState } from "react";

const DashbaordPage = () => {
  const [open, setOpen] = useState(false);
 return <div 
      className=" space-y-10 relative  bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
    <HeaderBar open={open} setOpen={setOpen}></HeaderBar>
   <ChangePasswordPage></ChangePasswordPage>
  
  </div>;
};

export default DashbaordPage;
