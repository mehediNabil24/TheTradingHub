/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useAddEmailMutation } from "@/redux/service/auth/faq/faqApi";
import { useGetHomeQuery } from "@/redux/service/auth/admin/adminApi";
import { useRouter } from "next/navigation";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const { data } = useGetHomeQuery(undefined);
  const [addEmail, { isLoading }] = useAddEmailMutation();
  const router = useRouter();

  // Find contact section data
  const contactSection = data?.data?.find(
    (item: any) => item.sectionType === "contactSection"
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addEmail(formData).unwrap();
      toast.success("Message sent successfully!");
      router.push("/thankpage");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      console.error("Contact form error:", err);
      toast.error(err?.data?.message || "Failed to send message");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 lg:px-12 lg:py-24 bg-slate-900 text-justify"
    >
      <div className="mx-auto container">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10">
            <div className="space-y-2 sm:space-y-3 text-center lg:text-start">
              
              {/* CONTACT US — text stays same */}
              <p className="bg-gradient-to-t from-[#4DD0FF] to-[#FF00A8] text-sm sm:text-base bg-clip-text text-transparent font-medium tracking-wider uppercase">
                CONTACT US
              </p>

              {/* Header replaced by title */}
              <h2
                className="text-3xl sm:text-4xl font-bold text-white leading-snug sm:leading-tight lg:leading-tight"
                dangerouslySetInnerHTML={{
                  __html: contactSection?.title || "Contact Us",
                }}
              />
            </div>

            {/* Paragraph replaced by content */}
            <p
              className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-relaxed text-center lg:text-start mb-8 lg:mb-0"
              dangerouslySetInnerHTML={{
                __html: contactSection?.content || "",
              }}
            />
          </div>

          {/* Right Form */}
          <div className="relative">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                
                {/* Name */}
                <div className="space-y-1 sm:space-y-2">
                  <label htmlFor="name" className="text-white text-sm sm:text-base font-medium">
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1 sm:space-y-2">
                  <label htmlFor="email" className="text-white text-sm sm:text-base font-medium">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
                  />
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Note: Email providers can be picky—be sure to check your Spam/Junk folder.
                  </p>
                </div>

                {/* Phone */}
                <div className="space-y-1 sm:space-y-2">
                  <label htmlFor="phone" className="text-white text-sm sm:text-base font-medium">
                    Phone <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
                  />
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Whether you&apos;re ready to move forward or want to learn more—We&apos;re here.
                  </p>
                </div>

                {/* Message */}
                <div className="space-y-1 sm:space-y-2">
                  <label htmlFor="message" className="text-white text-sm sm:text-base font-medium">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Button */}
                <div className="flex justify-center lg:justify-start">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="relative inline-flex items-center gap-2 sm:gap-3 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-white tracking-wide 
                      bg-gradient-to-t from-[#293b5f]/80 via-[#666f82]/50 to-[#293b5f]/50
                      shadow-[0_0_15px_rgba(50,100,100,0.5)] 
                      border border-white/20 
                      hover:shadow-[0_0_20px_rgba(77,208,255,0.5)]
                      transition-all duration-300 text-sm sm:text-base"
                  >
                    {isLoading ? "Sending..." : "CONTACT US"}
                    <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
