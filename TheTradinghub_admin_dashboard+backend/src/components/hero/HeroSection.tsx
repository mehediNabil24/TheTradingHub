/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useGetHomeQuery } from "@/redux/service/auth/admin/adminApi";
import image1 from "@/assets/bg (6).png";

export default function HeroSection() {
  const { data } = useGetHomeQuery(undefined);

  // Get heroSection data
  const heroData =
    data?.data?.find((item: any) => item.sectionType === "heroSection") || null;

  const rawTitle = heroData?.title || "";
  const rawContent = heroData?.content || "";

  // ---- FIX: KEEP HTML + KEEP LINE BREAKS + ONLY APPLY GRADIENT TO 2ND WORD ----
  const applyGradientToSecondWord = (html: string) => {
    if (!html) return "";

    // Match the first <p> or <div> or plain text block
    const match = html.match(/<(p|div)[^>]*>([\s\S]*?)<\/(p|div)>/i);

    if (!match) return html; // no paragraph found → return as-is

    const fullMatch = match[0];
    const inner = match[2];

    // Preserve existing <br>, formatting & spacing
    const words = inner.trim().split(/\s+/);

    if (words.length < 2) return html;

    const first = words[0];
    const second = words[1];
    const rest = words.slice(2).join(" ");

    const updatedFirstBlock = `
      <p>
        ${first}
        <span class="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
          ${second}
        </span>
        ${rest}
      </p>
    `;

    return html.replace(fullMatch, updatedFirstBlock);
  };

  // Apply gradient effect
  const finalTitleHTML = applyGradientToSecondWord(rawTitle);

  return (
    <div className="scroll-smooth bg-transparent">
      <div className="container mx-auto pt-10">
        
        {/* Welcome Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="h-[3px] bg-gradient-to-r from-transparent via-[#570648] to-transparent w-20 lg:w-44" />
            <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">
              WELCOME
            </span>
            <div className="h-[3px] bg-gradient-to-r from-transparent via-[#570648] to-transparent w-20 lg:w-44" />
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-6">
          <h1
            className="text-3xl md:text-[42px] font-bold text-white leading-tight mb-4"
            dangerouslySetInnerHTML={{
              __html:
                finalTitleHTML ||
                `
                <p>
                  Elevating 
                  <span class="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
                    Trading
                  </span>
                  . Because Every<br/>Decision Matters.
                </p>
              `,
            }}
          />

          {/* Paragraph */}
          <div
            className="text-[#C1C1C1] font-medium text-[17px] max-w-3xl mx-auto leading-relaxed"
            dangerouslySetInnerHTML={{
              __html:
                rawContent ||
                `<p>Smarter, autonomous trading systems powered by HALO — our proprietary AI engine.</p>`,
            }}
          />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            className="px-6 py-2 bg-gradient-to-b from-[#B3B8BB00] to-[#8AA8B099] text-white font-bold rounded-full hover:from-[#bac8cc99] hover:to-[#B3B8BB00] transition duration-300"
            onClick={() =>
              document
                .getElementById("product")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            EXPLORE PRODUCTS
          </button>

          <button
            className="px-8 py-3 bg-gradient-to-r from-purple-900 to-purple-900 text-white border border-white font-bold rounded-full hover:from-purple-800 hover:to-purple-950 transition duration-300"
            onClick={() =>
              document
                .getElementById("pricing")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            VIEW PRICING
          </button>
        </div>

        {/* Dashboard Image */}
        <div className="max-w-6xl mx-auto broder border-[#a280cb] border-x-[12px] border-t-[12px] rounded-t-[32px]">
          <Image
            src={image1}
            alt="Dashboard Mockup"
            className="w-full rounded-t-2xl shadow-2xl border-b-0"
          />
        </div>
      </div>
    </div>
  );
}
