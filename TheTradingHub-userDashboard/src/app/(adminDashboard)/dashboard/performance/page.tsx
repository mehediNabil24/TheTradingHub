'use client';


import Footer from "@/components/dashboard/footer/Footer";

import React  from "react";
import bgImage from "@/assets/group1.png";


import PerformancePage from "@/components/dashboard/filter/PerformancePage";

const DashbaordPage = () => {

  return <div 
      className=" relative  bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >

   
    <PerformancePage></PerformancePage>
    {/* <StatCards></StatCards> */}

    <Footer></Footer>
  </div>;
 
};

export default DashbaordPage;
