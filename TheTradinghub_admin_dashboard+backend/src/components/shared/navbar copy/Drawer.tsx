"use client";

import { CloseOutlined } from "@ant-design/icons";
import { Divider, Drawer } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GoogleTranslate from "@/components/language/Translate";
import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";

interface DrawerProps {
  open: boolean;
  setOpen: (val: boolean) => void;
}

const DrawerPage = ({ open, setOpen }: DrawerProps) => {
  const pathname = usePathname();
  const { data } = useGetPrivacyQuery({});
  const investorLogin = data?.data?.investorLogin || "#";

  const onClose = () => {
    setOpen(false);
  };

  const linkClasses = (href: string) =>
    `duration-300 ${
      pathname === href
        ? "text-[16px]urple-400 font-semibold"
        : "text-white hover:text-[16px]urple-300"
    }`;

  return (
    <Drawer
      title=""
      placement="right"
      onClose={onClose}
      open={open}
      className="!bg-gray-900 !text-white !p-6"
      closeIcon={<CloseOutlined className="text-[16px]xl !text-white" />}
    >
      {/* Navigation Links */}
      <div className="flex flex-col gap-4 text-lg font-medium">
        <Link href="/" onClick={onClose} className={linkClasses("/")}>
          Home
        </Link>
        <Link href="/#about" onClick={onClose} className={linkClasses("/about")}>
          About
        </Link>
        <Link href="/#why-us" onClick={onClose} className={linkClasses("/why-us")}>
          Why us
        </Link>
        <Link href="/products" onClick={onClose} className={linkClasses("/products")}>
          Products
        </Link>
        <Link href="/pricing" onClick={onClose} className={linkClasses("/pricing")}>
          Pricing
        </Link>
        <Link href="/#testimonials" onClick={onClose} className={linkClasses("/testimonials")}>
          Testimonials
        </Link>
        <Link href="/faq" onClick={onClose} className={linkClasses("/faq")}>
          FAQ
        </Link>
        <Link href="/#contact" onClick={onClose} className={linkClasses("/contact")}>
          Contact
        </Link>
        <Link href="/conversation" onClick={onClose} className={linkClasses("/blog")}>
          Conversation
        </Link>
      </div>

      <Divider className="border-gray-700 my-6" />

      {/* Google Translate Dropdown */}
      <div className="mb-4 w-full">
        <GoogleTranslate />
      </div>

      {/* Investor Login Button */}
      <div className="flex flex-col gap-3 mt-4">
        <Link
          href={investorLogin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="w-full text-center text-white font-semibold py-3 rounded-full bg-transparent border border-white/20 hover:bg-purple-700 hover:text-white transition-all"
        >
          INVESTOR LOGIN
        </Link>
      </div>
    </Drawer>
  );
};

export default DrawerPage;
