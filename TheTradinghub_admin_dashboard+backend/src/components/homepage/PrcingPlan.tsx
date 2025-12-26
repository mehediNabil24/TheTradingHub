/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import image1 from "@/assets/Rectangle 161124012 (5).png";
import bgImage from "@/assets/pricing-plan.png";
import { useRouter } from "next/navigation";
import { useGetHomeQuery } from "@/redux/service/auth/admin/adminApi";

export default function PricingSection() {
  const router = useRouter();

  const { data } = useGetHomeQuery(undefined);

  // Get pricing section data
  const pricingData =
    data?.data?.find((item: any) => item.sectionType === "pricingSection") || {};

  // Extract and split content paragraphs
  const contentHtml = pricingData?.content || "";
  const splitParagraphs = contentHtml
    .replace(/<p[^>]*>/g, "<p>")
    .split("</p>")
    .map((p:any) => p.trim())
    .filter((p:any) => p.length > 0)
    .map((p:any) => p + "</p>");

  const lastParagraph = splitParagraphs[splitParagraphs.length - 1];
  const otherParagraphs = splitParagraphs.slice(0, -1);

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat text-justify"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <section
        id="pricing"
        className="relative py-12 sm:py-16 lg:px-12 lg:py-24 overflow-hidden"
      >
        <div className="relative container mx-auto">
          <div className="grid gap-8 sm:gap-12 lg:gap-16 grid-cols-1 lg:grid-cols-2 items-center">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">
              {/* Top Title Section */}
              <div className="space-y-3 sm:space-y-4 text-center lg:text-start mb-8 lg:mb-0">
                <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] text-sm sm:text-base bg-clip-text text-transparent font-medium tracking-wider uppercase">
                  PRICING PLAN
                </p>

                {/* Dynamic Title → dangerous HTML */}
                <h2
                  className="text-2xl lg:text-[32px] font-bold text-white leading-snug sm:leading-tight lg:leading-tight"
                  dangerouslySetInnerHTML={{
                    __html: pricingData?.title || "",
                  }}
                />
              </div>

              {/* Mobile Image */}
              <div className="rounded-xl lg:hidden overflow-hidden">
                <Image
                  src={image1}
                  alt="Golden bull with digital trading elements and city lights"
                  width={800}
                  height={600}
                  className="w-full h-auto md:h-[450px] lg:h-[850px] object-cover"
                />
              </div>

              {/* All content paragraphs except last → dangerous HTML */}
              {otherParagraphs.map((para:any, index:any) => (
                <div
                  key={index}
                  className="text-[#C1C1C1] text-base sm:text-[15px] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: para }}
                />
              ))}

              {/* LAST paragraph with gradient background */}
              <div className="bg-gradient-to-tr from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent rounded-lg py-4 sm:py-6">
                <div
                  className="font-medium text-base sm:text-[15px] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: lastParagraph }}
                />
              </div>

              {/* Button */}
              <div className="flex justify-center lg:justify-start">
                <button
                  onClick={() => router.push("/pricing")}
                  className="relative inline-flex items-center gap-2 sm:gap-3 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-white tracking-wide 
                    bg-gradient-to-t from-[#293b5f]/80 via-[#666f82]/50 to-[#4a3d5b]/30
                    shadow-[0_0_15px_rgba(50,100,100,0.5)] sm:shadow-[0_0_20px_rgba(50,100,100,0.6)] 
                    border border-white/20 
                    hover:shadow-[0_0_20px_rgba(77,208,255,0.5)] sm:hover:shadow-[0_0_25px_rgba(77,208,255,0.5)] 
                    transition-all duration-300 text-sm sm:text-base"
                >
                  PRICING PLAN
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative hidden lg:block w-full">
              <div className="relative rounded-2xl overflow-hidden p-1">
                <div className="rounded-xl overflow-hidden">
                  <Image
                    src={image1}
                    alt="Golden bull with digital trading elements and city lights"
                    width={800}
                    height={600}
                    className="w-full h-auto md:h-[450px] lg:h-[800px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
