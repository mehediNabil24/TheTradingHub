/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import image1 from "@/assets/bus.png";
import { useRouter } from "next/navigation";
import { useGetHomeQuery } from "@/redux/service/auth/admin/adminApi";


export default function ProductsSection() {
  const router = useRouter();

  // Fetch home page sections
  const { data, isLoading, isError } = useGetHomeQuery({});

  // Get productSection from API
  const productSection = data?.data?.find(
    (item:any) => item.sectionType === "productSection"
  );

  if (isLoading)
    return <p className="text-center text-white py-10">Loading...</p>;

  if (isError)
    return <p className="text-center text-red-500 py-10">Failed to load content.</p>;

  return (
    <section
      id="product"
      className="relative py-12 sm:py-16 lg:px-12 lg:py-24 bg-transparent text-justify"
    >
      <div className="mx-auto container">
        <div className="grid gap-8 sm:gap-12 lg:gap-16 grid-cols-1 lg:grid-cols-2 items-center">

          {/* Left Image */}
          <div className="relative w-full order-2 lg:order-1">
            <div className="relative hidden lg:block rounded-2xl overflow-hidden">
              <Image
                src={image1}
                alt="Products Image"
                width={800}
                height={600}
                className="w-full h-auto md:h-[450px] lg:h-[700px] object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-4 sm:space-y-4 lg:space-y-6 order-1 lg:order-2">

            {/* Title Area */}
            <div className="space-y-3 sm:space-y-4 text-center lg:text-start mb-8 lg:mb-0">
              <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] bg-clip-text text-transparent text-sm sm:text-base font-medium tracking-wider uppercase">
                PRODUCTS
              </p>

              {/* Dynamic title */}
              <h2
                className="text-2xl lg:text-[32px] font-bold text-white leading-snug sm:leading-tight lg:leading-tight"
                dangerouslySetInnerHTML={{
                  __html:
                    productSection?.title ||
                    "Explore our portfolio of Expert Advisors",
                }}
              />

            </div>

            {/* Mobile Image */}
            <div className="lg:hidden relative rounded-2xl overflow-hidden">
              <Image
                src={image1}
                alt="Products Image"
                width={800}
                height={600}
                className="w-full h-auto md:h-[450px] lg:h-[850px] object-cover"
              />
            </div>

            {/* Dynamic Content */}
            <div
              className="text-[#C1C1C1] space-y-4 leading-relaxed sm:leading-relaxed lg:leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: productSection?.content || "",
              }}
            />

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start">
              <button
                onClick={() => router.push("/products")}
                className="relative inline-flex items-center gap-2 sm:gap-3 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-white tracking-wide
                bg-gradient-to-t from-[#293b5f]/80 via-[#666f82]/50 to-[#4a3d5b]/30
                shadow-[0_0_15px_rgba(50,100,100,0.5)] sm:shadow-[0_0_20px_rgba(50,100,100,0.6)]
                border border-white/20
                hover:shadow-[0_0_20px_rgba(77,208,255,0.5)] sm:hover:shadow-[0_0_25px_rgba(77,208,255,0.5)]
                transition-all duration-300 text-sm sm:text-base"
              >
                PRODUCTS
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
