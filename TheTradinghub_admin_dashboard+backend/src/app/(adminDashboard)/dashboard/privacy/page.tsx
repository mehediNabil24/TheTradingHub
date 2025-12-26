"use client";
// import PrivacyPage from "@/components/dashboard/privacy/Privacy";
import dynamic from "next/dynamic";

const PrivacyPage = dynamic(
  () => import("@/components/dashboard/privacy/Privacy"),
  { ssr: false } // <--- IMPORTANT
);

const DashbaordPage = () => {
  return <div>
   <PrivacyPage></PrivacyPage>
  </div>;
};

export default DashbaordPage;
