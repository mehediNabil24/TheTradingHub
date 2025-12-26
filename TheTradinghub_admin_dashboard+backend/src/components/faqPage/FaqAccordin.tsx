"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Skeleton } from "antd";
import bgImage from "@/assets/service.png";
import { useGetFaqQuery } from "@/redux/service/auth/faq/faqApi";

interface FaqItem {
  _id: string;
  question: string;
  answer: string;
  orderingIndex: number;
}

export default function FaqAccordion() {
  // store the id of the currently open accordion
  const [openItem, setOpenItem] = useState<string | null>(null);
  const { data, isLoading, isError } = useGetFaqQuery({});

  const toggleItem = (id: string) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  // Sort data by orderingIndex
  const sortedFaqs: FaqItem[] = data?.data
    ? [...data.data].sort((a, b) => a.orderingIndex - b.orderingIndex)
    : [];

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

      <section className="relative px-6 py-16 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-4xl  font-bold text-white mb-4">
              Looking for Answers?
            </h2>
            <p className="text-gray-400 text-[17px]">
              Our FAQ covers the most common concerns about AI trading, pricing,
              and safety.
            </p>
          </div>

          {/* Loading Skeleton */}
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-slate-900/20 p-6 rounded-lg">
                  <Skeleton.Input
                    active
                    size="default"
                    className="!w-1/2 !mb-2"
                  />
                  <Skeleton active paragraph={{ rows: 2 }} />
                </div>
              ))}
            </div>
          ) : isError || !data?.success ? (
            <div className="text-center text-red-500">
              Failed to load FAQ items.
            </div>
          ) : (
            <div className="space-y-4 relative z-10">
              {sortedFaqs.map((item) => {
                const key = item._id || item.orderingIndex.toString(); // fallback in case _id missing
                const isOpen = openItem === key;

                return (
                  <div
                    key={key}
                    className="bg-slate-900/20 backdrop-blur-sm border border-slate-700/20 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleItem(key)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/20 transition-colors"
                    >
                      <div className="flex items-center gap-6">
                        <span
                          className={`w-10 h-10 flex items-center justify-center rounded-md bg-gradient-to-b from-[#242424] to-transparent text-sm font-bold shadow-lg ${
                            isOpen ? "text-pink-400" : "text-white"
                          }`}
                        >
                          {item.orderingIndex.toString().padStart(2, "0")}
                        </span>
                        <h3
                          className={`text-[16px] font-semibold ${
                            isOpen ? "text-pink-400" : "text-white"
                          }`}
                        >
                          {item.question}
                        </h3>
                      </div>
                      <div className="flex-shrink-0 ml-4">
                        {isOpen ? (
                          <Minus className="w-6 h-6 text-pink-400" />
                        ) : (
                          <Plus className="w-6 h-6 text-white" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6">
                        <div className="pl-12">
                          <p className="text-gray-300 text-[15px] leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
