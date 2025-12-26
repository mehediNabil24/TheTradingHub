/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetHomeThankyouQuery } from "@/redux/service/auth/admin/adminApi";

export default function ThankYouPage() {
  const { data, isLoading } = useGetHomeThankyouQuery(undefined);
  const thankYouData = data?.data?.[0];

  return (
<div className="relative min-h-screen bg-gradient-to-b from-[#0b0b0f] via-[#0f0f17] to-[#08080c] flex items-start justify-center px-4 pt-32">

      
      {/* Background Glow Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/20 blur-[100px] rounded-full"></div>
      </div>

      {/* Animated Card */}
      <div className="relative w-full max-w-3xl bg-white/[0.04] rounded-2xl backdrop-blur-xl p-10 shadow-[0_0_25px_rgba(0,0,0,0.4)] animate-slideUp border border-white/10">

        {isLoading && (
          <p className="text-center text-white text-xl">Loading...</p>
        )}

        {!isLoading && thankYouData && (
          <>
            <div
              className="prose prose-invert max-w-none mx-auto text-[#D2D2D2] leading-relaxed text-lg"
              dangerouslySetInnerHTML={{
                __html: thankYouData?.content || "",
              }}
            />
          </>
        )}
      </div>

      {/* Slide Up Animation */}
      <style>{`
        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(60px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
