/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import bgImage from "@/assets/service.png";
import { useGetProductQuery } from "@/redux/service/auth/product/ProductApi";
import { Skeleton } from "antd";

export default function ExpertAdvisorsShowcase() {
  const { data, isLoading, isError } = useGetProductQuery(undefined);

  if (isLoading) {
    return (
      <div
        className="relative bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage.src})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="relative lg:px-12">
            <div className="mx-auto container">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 space-y-4"
                  >
                    <Skeleton active paragraph={{ rows: 4 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (isError || !data?.success) {
    return (
      <div className="text-center text-red-500 py-20">
        Failed to load Expert Advisors
      </div>
    );
  }

  // ✅ sort by orderingIndex ascending (lowest first)
  const expertAdvisors = [...data.data].sort(
    (a: any, b: any) => a.orderingIndex - b.orderingIndex
  );

  return (
    <div
      className="relative bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage.src})`,
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/30"></div>

      <section className="relative py-16 lg:py-24 overflow-hidden text-justify lg:text-start">
        <div className="relative lg:px-12">
          <div className="mx-auto container">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {expertAdvisors.map((ea: any) => (
                <div
                  key={ea.id}
                  className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 space-y-6"
                >
                  <div className="space-y-4">
                    <h3 className="text-[16px]l font-bold bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent">
                      {ea.name}
                    </h3>

                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span>As of this date:</span>
                      <span className="text-white">
                        {new Date(ea.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-700/50 rounded-lg p-3 text-center">
                      <div className="text-[15px]s text-gray-400 mb-1">Monthly Avg</div>
                      <div className="text-[15px]xl font-bold text-white">
                        {ea.monthlyAvg}%
                      </div>
                    </div>
                    <div className="bg-slate-700/50 rounded-lg p-3 text-center">
                      <div className="text-[15px]s text-gray-400 mb-1">Daily Avg</div>
                      <div className="text-[15px]xl font-bold text-white">
                        {ea.dailyAvg}%
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-700/50 rounded-lg p-3 text-center">
                      <div className="text-[15px]s text-gray-400 mb-1">
                        Equity Stop Loss
                      </div>
                      <div className="text-[15px]l font-bold text-white">
                        {ea.equityStopLoss}%
                      </div>
                    </div>
                    <div className="bg-slate-700/50 rounded-lg p-3 text-center">
                      <div className="text-[15px]s text-gray-400 mb-1">
                        Avg Trade Length
                      </div>
                      <div className="text-[15px]l font-bold text-white">
                        {ea.avgTradeLength}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed">
                    {ea.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
