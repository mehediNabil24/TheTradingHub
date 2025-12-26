"use client";

import React, { useEffect, useState } from "react";


export default function ThankYouPage() {

  const [templateHtml, setTemplateHtml] = useState<string>("");

  useEffect(() => {
    const savedTemplate = localStorage.getItem("thankyouTemplate");

    if (savedTemplate) {
      // ⭐ Remove automated footer split across two <p> tags
      const filteredTemplate = savedTemplate.replace(
        /<p[^>]*>\s*This is an automated message\. Do Not Reply\.\s*<\/p>\s*<p[^>]*>\s*©\s*\d{4}\s*The Trading Hub\. All rights reserved\.\s*<\/p>/gi,
        ""
      );

      setTemplateHtml(filteredTemplate.trim());
    } else {
      setTemplateHtml("<p>No thank-you message found.</p>");
    }
  }, []);

  return (
    <div className="w-full flex items-center justify-center">
      <div
        className="rounded-3xl w-full max-w-4xl
          border border-gray-500 
          bg-[linear-gradient(149deg,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0)_50%,rgba(153,153,153,0.12)_100%)] 
          shadow-[0_15px_60px_rgba(0,0,0,0.06)] 
          p-[24px] md:p-[48px] 3xl:p-[64px] 4xl:p-[80px]
          text-center"
      >
        <div
          className="text-gray-300 leading-relaxed text-sm md:text-base max-w-2xl mx-auto space-y-4"
          dangerouslySetInnerHTML={{ __html: templateHtml }}
        />

        {/* <button
          onClick={() => router.push("/")}
          className="mt-8 px-6 py-3 bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white 
                     font-semibold rounded-full hover:opacity-90 transition"
        >
          Go to Home
        </button> */}
      </div>
    </div>
  );
}
