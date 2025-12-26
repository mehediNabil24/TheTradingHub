/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import image1 from "@/assets/bg-4.png";
import image2 from "@/assets/why.png";
import image3 from "@/assets/security 1.png";
import { useGetHomeQuery, useGetChooseListQuery } from "@/redux/service/auth/admin/adminApi";

export default function WhyChooseUs() {
  const { data } = useGetHomeQuery(undefined);
  const { data: chooseListData } = useGetChooseListQuery(undefined);

  // Extract whySection only
  const whyData = data?.data?.find(
    (item: any) => item.sectionType === "whySection"
  );

  // Feature list from API
  const featureList = chooseListData?.data || [];

  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${image1.src})` }}
    >
      <div className="py-12 sm:py-16 lg:px-12 lg:py-24">
        <div id="why-us" className="relative scroll-smooth container mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-16 items-start text-justify">
            
            {/* Left Content */}
            <div className="space-y-4 sm:space-y-4 w-full lg:w-[55%] xl:w-[50%]">

              {/* Heading */}
              <div className="space-y-1 sm:space-y-2 text-center lg:text-start mb-8 lg:mb-0">
                <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent font-bold tracking-wider uppercase text-sm sm:text-base">
                  WHY CHOOSE US
                </p>

                {/* Dynamic Title */}
                <h2
                  className="text-2xl lg:text-[32px] font-bold text-white leading-snug sm:leading-tight lg:leading-tight"
                  dangerouslySetInnerHTML={{
                    __html: whyData?.title || "Why Choose Us",
                  }}
                />
              </div>

              {/* Mobile Image */}
              <div className="lg:hidden relative">
                <Image
                  src={image2}
                  alt="THE TRADING HUB Logo"
                  width={800}
                  height={600}
                  className="w-full h-auto lg:h-[850px] rounded-2xl object-cover"
                />
              </div>

              {/* Dynamic Content */}
              <div
                className="text-gray-300 text-base sm:text-lg lg:text-[15px] leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{
                  __html: whyData?.content || "",
                }}
              />
            </div>

            {/* Desktop Image */}
            <div className="w-full hidden lg:block lg:w-[45%] xl:w-[50%]">
              <div className="relative">
                <Image
                  src={image2}
                  alt="THE TRADING HUB Logo"
                  width={800}
                  height={600}
                  className="w-full h-auto lg:h-[700px] rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* Features Grid - Loaded From API */}
          <div className="mt-12 sm:mt-16 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-2">
           {[...featureList].reverse().map((feature: any) => (
              <div
                key={feature.id}
                className="flex gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#5d556f] to-[#5d556f] flex items-center justify-center overflow-hidden">
                    <Image
                      src={image3}
                      alt="Icon"
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <h4 className="text-white text-base sm:text-[16px] font-bold">
                    {feature.title}
                  </h4>
                  <p className="text-gray-300 text-sm sm:text-[15px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
