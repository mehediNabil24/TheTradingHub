/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetPricingQuery } from "@/redux/service/auth/price/priceApi";
import { Skeleton } from "antd";

export default function SubscriptionPricing() {
  const { data, isLoading, isError } = useGetPricingQuery(undefined);

  if (isLoading) {
    return (
      <section className="relative py-12 md:px-8 lg:px-12 lg:py-24 bg-transparent overflow-hidden">
        <div className="relative z-10 container mx-auto">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-4xl  font-bold text-white mb-4">
              Subscription Pricing - Forex & Futures Expert Advisors
            </h2>
            <p className="text-gray-300 text-base md:text-lg">
              No backroom deals. No fine print. Just fair pricing for everyone.
            </p>
          </div>

          {/* Skeleton for desktop table */}
          <div className="hidden md:block bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-5 gap-4 p-4 lg:p-6 border-b border-slate-700/30 last:border-b-0"
              >
                {[...Array(5)].map((__, j) => (
                  <Skeleton
                    key={j}
                    active
                    paragraph={false}
                    title={{ width: "80%" }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Skeleton for mobile cards */}
          <div className="md:hidden space-y-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4"
              >
                <Skeleton active paragraph={{ rows: 4 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError || !data?.success) {
    return (
      <div className="text-center text-red-500 py-20">
        Failed to load pricing
      </div>
    );
  }

  // ✅ sort pricing by orderingIndex (lowest first)
  const pricingData = [...data.data].sort(
    (a: any, b: any) => a.orderingIndex - b.orderingIndex
  );

  return (
    <section className="relative py-12 md:px-8 lg:px-12 lg:py-24 bg-transparent overflow-hidden">
      <div className="relative z-10 container mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-[32px] font-bold text-white mb-4">
            Subscription Pricing - Forex & Futures Expert Advisors
          </h2>
          <p className="text-gray-300 text-base md:text-lg">
            No backroom deals. No fine print. Just fair pricing for everyone.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="grid grid-cols-5 gap-4 p-4 lg:p-6 bg-slate-800/70 border-b border-slate-700/50">
            <div className="text-white font-semibold text-sm sm:text-[15px]">
              Equity / Account Range
            </div>
            <div className="text-white font-semibold text-sm sm:text-[15px]">
              Product Type
            </div>
            <div className="text-white font-semibold text-sm sm:text-[15px]">
              Subscription
            </div>
            <div className="text-white font-semibold text-sm sm:text-[15px]">
              Base Price
            </div>
            <div className="text-white font-semibold text-sm sm:text-[15px]">
              Additional Licenses
            </div>
          </div>

          {pricingData.map((row: any) => (
            <div
              key={row.id}
              className="grid grid-cols-5 gap-4 p-4 lg:p-6 border-b border-slate-700/30 last:border-b-0 hover:bg-slate-700/20 transition-colors"
            >
              <div className="relative">
                <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-xl p-3 lg:p-4 text-center">
                  <div className="text-white font-bold text-sm sm:text-[15px]">
                    {row.equityRange}
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <span className="text-white font-medium text-sm sm:text-[15px]">
                  {row.productType}
                </span>
              </div>

              <div className="flex items-center">
                <span className="text-white text-sm sm:text-[15px]">
                  {row.subscription}
                </span>
              </div>

              <div className="flex items-center">
                <div>
                  <div className="text-white font-bold text-sm sm:text-[15px]">
                    {row.basePrice}
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <span className="text-white font-bold text-sm sm:text-[15px]">
                  {row.additionalLicenses}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {pricingData.map((row: any) => (
            <div
              key={row.id}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4"
            >
              <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-xl p-4 text-center mb-4">
                <div className="text-white font-bold text-lg">
                  {row.equityRange}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Product Type</span>
                  <span className="text-white font-medium">
                    {row.productType}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Subscription</span>
                  <span className="text-white">{row.subscription}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Base Price</span>
                  <span className="text-white font-bold">{row.basePrice}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Additional Licenses</span>
                  <span className="text-white font-bold">
                    {row.additionalLicenses}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
