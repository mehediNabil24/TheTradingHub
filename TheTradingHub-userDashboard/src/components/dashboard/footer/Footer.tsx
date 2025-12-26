/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import imageFacebook from "@/assets/Social media.png";
import imageInstagram from "@/assets/6.png";
import imageTwitter from "@/assets/3.png";
import imageYoutube from "@/assets/4.png";
import imageLinkedIn from "@/assets/5.png";
import logo from "@/assets/logo/Asset 3 1.png"
import Image from "next/image"
import { useGetPrivacyQuery } from "@/redux/service/user/userApi";


export default function Footer() {
   const { data, isLoading, error } = useGetPrivacyQuery({});

    const iconMap: Record<string, any> = {
    Facebook: imageFacebook,
    Instagram: imageInstagram,
    Twitter: imageTwitter,
    YouTube: imageYoutube,
    Linkedin: imageLinkedIn,
    LinkedIn: imageLinkedIn, // some APIs may use "LinkedIn"
  };

  const socials = data?.data?.socialLinks || [];

  if (isLoading) return <p className="text-white text-center">Loading...</p>;
  if (error) return <p className="text-red-500">Failed to load social links.</p>;
  return (
    <footer className=" py-12">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-8 px-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image src={logo} alt="The Trading Hub" className=" h-12 md:h-14 w-auto" />
         
        </div>

        {/* Links */}
        <div className="flex gap-4 lg:gap-8 text-[12px] md:text-[16px]   text-white">
          <a href="https://thetradinghub.com/" className="hover:text-pink-400 transition-colors">Home</a>
          <a href="https://thetradinghub.com/terms" className="hover:text-pink-400 transition-colors">Terms & Service</a>
          <a href="https://thetradinghub.com/privacy" className="hover:text-pink-400 transition-colors">Privacy Policy</a>
          <a href="https://thetradinghub.com/faq" className="hover:text-pink-400 transition-colors">FAQ</a>
        </div>

        {/* Social Icons (replace with images) */}
      <div className="flex gap-3 sm:gap-6">
              {socials.map((s: any) => {
                const icon = iconMap[s.name] || imageFacebook; // fallback
                return (
                  <a
                    key={s.id}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:brightness-110 cursor-pointer "
                  >
                    <Image src={icon} alt={s.name} className="w-10 h-10" />
                  </a>
                );
              })}
            </div>

        {/* Copyright */}
       <div className=" text-center">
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
  )
}
