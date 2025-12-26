"use client";

import bgImage from "@/assets/service.png";
import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";
import { Skeleton } from "antd";


export default function TermsOfService() {
  const { data, isLoading, isError } = useGetPrivacyQuery({});

  return (
    <div
      className="relative bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage.src})`,
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <section className="relative bg-transparent">
        <div className="relative z-10  py-16 lg:px-12 lg:py-24">
          <div className="mx-auto container text-white text-justify">
            {/* Loading Skeleton */}
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-slate-900/20 p-6 rounded-lg border border-slate-700/20"
                  >
                    <Skeleton.Input active size="default" className="!w-1/2 !mb-2" />
                    <Skeleton active paragraph={{ rows: 4 }} />
                  </div>
                ))}
              </div>
            ) : isError || !data?.success ? (
              <div className="text-center text-red-500">
                Failed to load Terms & Conditions.
              </div>
            ) : (
              <div
                className="prose prose-invert max-w-none text-sm leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: data?.data?.termsAndCondition || "",
                }}
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
