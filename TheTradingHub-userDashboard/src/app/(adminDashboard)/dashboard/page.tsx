'use client';
import { EconomicEvents } from "@/components/dashboard/economicEvents/EconomicEvents";
import Footer from "@/components/dashboard/footer/Footer";
import bgImage from "@/assets/group2.png";
import { TradePrediction } from "@/components/dashboard/gaugeChart/TradePrediction";
import HeaderBar from "@/components/dashboard/headbar/Headbar";
import NewsEvents from "@/components/dashboard/newsEvents/NewsEvents";
import { TradingBotGrid } from "@/components/dashboard/tradingBot/TradingBotGrid";
import { useState, useEffect, useRef } from "react";

const DashbaordPage = () => {
  const [open, setOpen] = useState(false);

  // Ref to store timeout ID for cleanup
  const refreshTimeout = useRef<NodeJS.Timeout | null>(null);

  // Function to trigger refresh in child components
  const refreshData = async () => {
    // If your components have exposed refetch methods, call them here
    // e.g., tradingBotRef.current?.refetch()
    // For now, we just schedule the next refresh

    refreshTimeout.current = setTimeout(refreshData, 5000); // 5 sec
  };

  // Setup auto-refresh on mount
  useEffect(() => {
    refreshData();

    return () => {
      if (refreshTimeout.current) clearTimeout(refreshTimeout.current); // cleanup
    };
  }, []);

  return (
    <div
      className="space-y-10 relative bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <HeaderBar open={open} setOpen={setOpen} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 max-w-8xl">
        {/* Trading Bot - span 2 on md and lg */}
        <div className="md:col-span-2">
          <TradingBotGrid />
        </div>

        {/* Economic Events - full width on mobile */}
        <div className="col-span-1">
          <EconomicEvents />
        </div>
      </div>

      <NewsEvents />
      <TradePrediction />
      <Footer />
    </div>
  );
};

export default DashbaordPage;
