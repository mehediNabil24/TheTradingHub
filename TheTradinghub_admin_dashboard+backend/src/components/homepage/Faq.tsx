/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { ArrowRight } from "lucide-react";
import Image1 from "@/assets/faq.png";
import { useRouter } from "next/navigation";
import { useGetHomeQuery } from "@/redux/service/auth/admin/adminApi";


export default function FaqSection() {
  const router = useRouter();

  // Fetch all home sections
  const { data, isLoading } = useGetHomeQuery({});

  // Filter FAQ section (sectionType = "faqSection")
  const faqSection = data?.data?.find(
    (item: any) => item.sectionType === "faqSection"
  );

  const title = faqSection?.title || "Looking For Answers? Start Here.";
  const content = faqSection?.content || "";

  if (isLoading) {
    return (
      <div className="text-center text-white py-10">
        Loading FAQ...
      </div>
    );
  }

  return (
    <div id="faq" className="bg-slate-900 justify-text">
      <section className="relative px-4 py-12 sm:py-16 lg:px-12 lg:py-24 rounded-2xl overflow-hidden">
        
        {/* Background Image */}
        <div
          className="relative bg-cover bg-center bg-no-repeat rounded-2xl"
          style={{ backgroundImage: `url(${Image1.src})` }}
        >
          <div className="absolute inset-0 bg-black/30 rounded-2xl"></div>

          {/* Content */}
          <div className="relative p-6 sm:p-8 md:p-12 mx-auto max-w-4xl text-center">
            <div className="space-y-6 sm:space-y-8">

              {/* Label */}
              <p className="text-[16px] text-sm sm:text-base font-medium tracking-wider uppercase text-white/80">
                FAQ
              </p>

              {/* Title from API */}
              <h2 className="text-2xl lg:text-[32px] font-bold text-white leading-snug sm:leading-tight lg:leading-tight"
              dangerouslySetInnerHTML={{ __html: title }}
              />
                
           

              {/* Description — KEEP SAME PARAGRAPH STYLE */}
              <div
                className="text-white/90 text-base sm:text-[15px] leading-relaxed max-w-3xl mx-auto space-y-4"
                dangerouslySetInnerHTML={{ __html: content }}
              />

              {/* Button */}
              <div className="pt-4">
                <button
                  onClick={() => router.push("/faq")}
                  className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold bg-white hover:bg-white/90 transition-colors text-sm sm:text-base text-black"
                >
                  FAQ
                  <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
