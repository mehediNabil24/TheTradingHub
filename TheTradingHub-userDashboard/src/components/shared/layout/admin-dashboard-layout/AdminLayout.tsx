"use client";

import halo from "@/assets/element-3.png";
import account from "@/assets/account.png";
import contact from "@/assets/contact.png";
import performance from "@/assets/Vector.png";
import logoutIcon from "@/assets/logout.png";

import AdminLayout, { getItem, MenuItem } from "@/components/shared/layout/Layout";

import Link from "next/link";
import { ReactNode } from "react";
import { LuLock } from "react-icons/lu";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/features/auth";

const SuperAdminLayout = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  const navItems: MenuItem[] = [
    getItem(
      <Link href="/dashboard">HALO Dashboard</Link>,
      "/dashboard",
      <Image src={halo} width={20} height={20} alt=""/>
    ),
    getItem(
      <Link href="/dashboard/performance">Performance Dashboard</Link>,
      "/dashboard/halo",
      <Image src={performance} width={20} height={20} alt=""/>
    ),
    getItem(
      <Link href="/dashboard/accountConnection">Account Connection</Link>,
      "/dashboard/accountConnection",
      <Image src={account} width={20} height={20} alt=""/>
    ),
    getItem(
      <Link href="/dashboard/contact">Contact/Support</Link>,
      "/dashboard/contact",
      <Image src={contact} width={20} height={20} alt=""/>
    ),
    getItem(
      <Link href="/dashboard/changePassword">Change Password</Link>,
      "/dashboard/changePassword",
      <LuLock className="w-[22px]" />
    ),
    getItem(
      <button
        onClick={handleLogout}
        className="flex items-center gap-[18px] text-left w-full"
      >
        <Image src={logoutIcon} width={20} height={20} alt=""/>
        LogOut
      </button>,
      "logout"
    ),
  ];

  return <AdminLayout menu={navItems}>{children}</AdminLayout>;
};

export default SuperAdminLayout;
