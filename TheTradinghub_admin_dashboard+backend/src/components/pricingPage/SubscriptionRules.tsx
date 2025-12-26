/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Check } from "lucide-react";
import { Skeleton } from "antd";
import { useGetRuleQuery } from "@/redux/service/auth/rule/ruleApi";

export default function SubscriptionRules() {
  const { data, isLoading, isError } = useGetRuleQuery({});

  // ✅ sort rules by orderingIndex ascending
  const rules = data?.success
    ? [...data.data].sort((a: any, b: any) => a.orderingIndex - b.orderingIndex)
    : [];

  return (
    <section className="relative pb-16 lg:px-12 bg-transparent lg:pb-24">
      <div className="relative mx-auto container">
        <h2 className="text-[16px]xl lg:text-[22px] font-bold text-white mb-8 tracking-wide text-center lg:text-start">
          SUBSCRIPTIONS RULES AND NOTES:
        </h2>

        {/* Skeleton while loading */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-gray-700" />
                </div>
                <Skeleton.Input active size="default" className="!w-full !h-6" />
              </div>
            ))}
          </div>
        ) : isError || !data?.success ? (
          <div className="text-center text-red-500">
            Failed to load subscription rules.
          </div>
        ) : (
          <div className="space-y-6">
            {rules.map((item: { id: string; rule: string }) => (
              <div key={item.id} className="flex items-start gap-4 group">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
                <p className="text-white text-[15px] leading-relaxed flex-grow">
                  {item.rule}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
