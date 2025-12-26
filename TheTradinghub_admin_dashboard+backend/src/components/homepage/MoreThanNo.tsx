/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useGetHomeQuery } from "@/redux/service/auth/admin/adminApi";
import image1 from "@/assets/about.png";
import image2 from "@/assets/about1.png";

export default function TradingPlatform() {
  const { data } = useGetHomeQuery(undefined);

  // Filter only aboutSection data
  const aboutSection =
    data?.data?.find((item: any) => item.sectionType === "aboutSectionsss") ||
    null;

  // Filter HALO Introduction section
  const haloSection =
    data?.data?.find((item: any) => item.sectionType === "haloIntroduction") ||
    null;

  // Extract traits from HALO content (if possible)
  // const haloTraits = haloSection?.content
  //   ? (haloSection.content.match(/-\s*([A-Za-z]+)/g) || []).map(t =>
  //     t.replace("-", "").trim()
  //   )
  //   : ["Faster", "Smarter", "Adaptable", "Unbiased"];

  return (
    <div id="about" className="bg-slate-900 text-justify">
      {/* First Section */}
      <section className="relative py-12 sm:py-16 lg:px-12 lg:py-24">
        <div className="container mx-auto">
          <div className="flex flex-col-reverse lg:flex-row lg:gap-16 gap-8 items-center">
            {/* Left Image */}
            <div className="w-full hidden lg:block lg:w-[55%]">
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src={image1}
                  alt="Trading monitors displaying charts and market data"
                  width={800}
                  height={600}
                  className="w-full h-auto lg:h-[700px] object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-[45%] space-y-4 sm:space-y-4">
              <div className="space-y-2 text-center lg:text-start sm:space-y-4 mb-8 lg:mb-0">
                <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent font-bold tracking-wider uppercase text-sm sm:text-base">
                  ABOUT US
                </p>

                <h2
                  className="text-2xl lg:text-[32px] font-bold text-white leading-snug sm:leading-tight lg:leading-tight"   dangerouslySetInnerHTML={{
                    __html: aboutSection?.title || "More Than NumbersA Mission With Purpose",
                  }}
                />
                   
               
              </div>

              {/* Mobile Image */}
              <div className="relative lg:hidden rounded-2xl overflow-hidden">
                <Image
                  src={image1}
                  alt="Trading monitors displaying charts and market data"
                  width={800}
                  height={500}
                  className="w-full h-auto lg:h-[700px] object-cover"
                />
              </div>

              {/* Paragraph / content */}
              <div
                className="text-gray-300 text-base sm:text-lg lg:text-[15px] leading-relaxed sm:leading-relaxed lg:leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: aboutSection?.content || `
                  <p>At THE TRADING HUB, we believe trading is more than charts and technicalities. It's a mission.</p>
                  <p>- A Mission to empower</p>
                  <p>- A Mission to evolve</p>
                  <p>- A Mission to guide and grow, the capital that matters most to you.</p>
                  <p>We’re here to level the playing field. By democratizing access to intelligent, self-directed trading systems, The TRADING Hub is making the future of finance more inclusive, and far more powerful.</p>
                  <p>This isn’t just about automation. It’s about equipping you with the edge to win, confidently, consistently, and intelligently.</p>
                ` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Second Section */}
      <section className="relative py-12 sm:py-16 lg:px-10 lg:py-24">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row lg:gap-16 gap-8 items-center">
            {/* Left Content */}
            <div className="w-full lg:w-[45%] space-y-4 sm:space-y-4">
              <div className="space-y-2 sm:space-y-4 text-center lg:text-start mb-8 lg:mb-0">
                <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent text-sm sm:text-base font-medium tracking-wider uppercase">
                  INTRODUCING HALO
                </p>
                <h2 className="text-2xl lg:text-[32px] font-bold text-white leading-snug sm:leading-tight lg:leading-tight"   dangerouslySetInnerHTML={{
                    __html: haloSection?.title || "AI That Understands the Markets — and You",
                  }}/>
                 
              </div>

              {/* Mobile Image */}
              <div className="relative lg:hidden rounded-2xl overflow-hidden">
                <Image
                  src={image2}
                  alt="Hand interacting with tablet showing trading interface"
                  width={800}
                  height={600}
                  className="w-full h-auto lg:h-[700px] object-cover"
                />
              </div>

              {/* HALO content */}
              <div
                className="text-gray-300 text-base sm:text-lg lg:text-[15px] leading-relaxed sm:leading-relaxed lg:leading-relaxed space-y-2"
                dangerouslySetInnerHTML={{
                  __html: haloSection?.content || `
                  <p>Meet HALO, our groundbreaking, context-aware AI trading engine. HALO isn’t just software. It’s the culmination of years of research, innovation, and testing built to deliver a truly autonomous, high-performance trading experience.</p>
                  <p>HALO combines cutting-edge machine learning, real-time data pipelines, and intelligent execution logic to deliver trades that are:</p>
                ` }}
              />

              {/* Traits with dots */}
              {/* <div className="space-y-2 sm:space-y-2">
                {haloTraits.map((trait, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-white rounded-full flex-shrink-0"></div>
                    <p className="text-white text-base sm:text-lg lg:text-[15px] font-medium">{trait}</p>
                  </div>
                ))}
              </div>

              <p className="text-gray-300 text-base sm:text-lg lg:text-[15px] leading-relaxed">
                Unlike conventional trading bots, HALO learns as it trades, constantly refining its strategies based on real-world conditions. It analyzes live market data, identifies patterns, and executes trades with extreme precision, so you can trade smarter without lifting a finger.
              </p> */}
            </div>

            {/* Right Image */}
            <div className="w-full hidden lg:block lg:w-[55%]">
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src={image2}
                  alt="Hand interacting with tablet showing trading interface"
                  width={800}
                  height={600}
                  className="w-full h-auto lg:h-[750px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
