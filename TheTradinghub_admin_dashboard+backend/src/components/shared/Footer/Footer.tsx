/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";

// Import your social icons
import logo from "@/assets/logo/Asset 3 1.png";
import imageFacebook from "@/assets/Social media.png";
import imageInstagram from "@/assets/6.png";
import imageTwitter from "@/assets/3.png";
import imageYoutube from "@/assets/4.png";
import imageLinkedIn from "@/assets/5.png";

export default function Footer() {
  const { data, isLoading, error } = useGetPrivacyQuery({});
  const investorLogin = data?.data?.investorLogin || "#";

  // Map of icon images based on social name
  const iconMap: Record<string, any> = {
    Facebook: imageFacebook,
    Instagram: imageInstagram,
    Twitter: imageTwitter,
    YouTube: imageYoutube,
    Linkedin: imageLinkedIn,
    LinkedIn: imageLinkedIn, // some APIs may use "LinkedIn"
  };

  const socials = data?.data?.socialLinks || [];

  if (isLoading) return <p className="text-white">Loading social links...</p>;
  if (error) return <p className="text-red-500">Failed to load social links.</p>;

  return (
    <footer className="relative bg-gray-900  py-12 sm:py-16 lg:px-12">
      <div className="mx-auto container">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">
          {/* Logo and Description */}
          <div className="space-y-6 flex flex-col items-start sm:items-start">
            <Image src={logo} alt="THE TRADING HUB Logo" className="h-12 w-auto" />
            <p className="text-gray-300 text-sm sm:text-[15px] leading-relaxed">
              Smarter, autonomous trading systems powered by HALO — our
              proprietary AI engine.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {socials.map((s: any) => {
                const icon = iconMap[s.name] || imageFacebook; // fallback
                return (
                  <a
                    key={s.id}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:brightness-110 cursor-pointer "
                  >
                    <Image src={icon} alt={s.name} className="w-8 h-8" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-[17px]">Company</h4>
             <div className="space-y-2 sm:space-y-3">
              <Link href="/" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Home
              </Link>
              <Link href="/#about" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                About
              </Link>
              <Link href="/#why-us" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Why Us
              </Link>
              <Link href="/products" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Product
              </Link>
              <Link href="/pricing" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Pricing
              </Link>
              <Link href="/#testimonials" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Testimonials
              </Link>
              <Link href="/faq" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                FAQ
              </Link>
              <Link href="/#contact" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Contact
              </Link>
            </div>
          </div>

          {/* Useful Links */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-[17px]">Useful Links</h4>
            {/* <div className="space-y-2 sm:space-y-3">
              {[
                { name: "Contact", href: "#contact" },
                { name: "FAQ", href: "/faq" },
                { name: "Terms of Services", href: "/terms" },
                { name: "Privacy Policy", href: "/privacy" },
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="block text-gray-300 hover:text-white text-sm sm:text-base"
                >
                  {link.name}
                </a>
              ))}
            </div> */}
             <div className="space-y-2 sm:space-y-3">
            
              <Link href="/#contact" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Contact
              </Link>
              <Link href="/faq" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                FAQ
              </Link>
              <Link href="/terms" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
               Terms of Services
              </Link>
             
              <Link href="/privacy" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Privacy Policy
              </Link>
              <Link href="/conversation" className="block text-gray-300 hover:text-white text-sm sm:text-[15px]">
                Conversation
              </Link>
            
            </div>
          </div>

          {/* Investor Login Button */}
          <div className="flex justify-start sm:justify-start lg:justify-end items-start mt-4 sm:mt-0">
            <Link
              href={investorLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] sm:text-[14px] tracking-wide font-semibold text-white px-4 sm:px-6 py-2 rounded-full overflow-hidden bg-gradient-to-b from-[#B3B8BB00] to-[#8AA8B099] shadow-[inset_0_1px_8px_rgba(255,255,255,0.4),0_0_10px_rgba(0,0,0,0.5)] border border-white/20 hover:brightness-110 transition-all flex items-center gap-2 w-full sm:w-auto justify-center whitespace-nowrap"
            >
              INVESTOR LOGIN
            </Link>
          </div>
        </div>

        {/* Copyright */}
       <div className="mt-12 pt-8 border-t border-slate-600 text-center">
  <p className="text-gray-400 text-sm ">
    © {new Date().getFullYear()}{" "}
    <span className="bg-gradient-to-tr from-[#4DD0FF] to-[#FF00A8] text-[16px] bg-clip-text text-transparent font-semibold">
      THE TRADING HUB
    </span>
    . All rights reserved.
  </p>
</div>

      </div>
    </footer>
  );
}
