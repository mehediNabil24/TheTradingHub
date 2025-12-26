/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { ReactNode, useState } from "react";
import logo from "@/assets/logo/Asset 3 1.png";
import { MenuOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Layout, Menu } from "antd";
import Image from "next/image";
import Link from "next/link";

import { MdLogout } from "react-icons/md";
import { FiSun, FiMoon } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/features/auth";
import { useTheme } from "next-themes";

const { Header, Content, Sider } = Layout;

export type MenuItem = Required<MenuProps>["items"][number];

export function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

interface AdminLayoutProps {
  children: ReactNode;
  menu: MenuItem[];
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, menu }) => {
  const [open, setOpen] = useState<boolean>(false);
  const dispatch = useDispatch();
  const { theme, setTheme } = useTheme(); // ← theme hook

  const [selectedKey, setSelectedKey] = useState("/dashboard");

  const handleClick = ({ key }: any) => {
    setSelectedKey(key);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Layout className="transition-colors duration-300 h-screen overflow-y-hidden">
      {/* Sidebar */}
      <Sider
        width={220}
        className={`!bg-[#121826] !overflow-y-auto !fixed lg:!static h-full !text-white z-50 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
        theme="dark"
        collapsed={false}
      >
        <Link
          href={"/"}
          className="flex justify-center items-center py-3 border-b border-[#ffffff1a]"
        >
          <Image className="w-[150px]" src={logo} alt="logo" />
        </Link>

        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={handleClick}
          items={menu}
          style={{
            backgroundColor: "#121826",
            fontWeight: "500",
            color: "white",
          }}
          inlineIndent={16}
          rootClassName="custom-sidebar"
        />
      </Sider>

      <Layout className="transition-colors duration-300">
        {/* Header */}
        <Header
          className={`flex items-center justify-between px-6 transition-colors duration-300 ${
            theme ===  "bg-[#121826] text-white"
          }`}
        >
          {/* Welcome text */}
          <h2 className="text-[16px]l hidden text-white lg:block sm:text-[16px]xl lg:text-3xl font-semibold w-full">
            Welcome back!
          </h2>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`p-2 rounded transition-colors duration-300 ${
                theme === "dark"
                  ? "bg-gray-700 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>

            {/* Mobile menu toggle */}
            <MenuOutlined
              onClick={() => setOpen(!open)}
              className="lg:!hidden text-[16px]xl !text-white"
            />

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center font-senibold text-lg gap-2 text-white"
            >
              <MdLogout size={30} />
              Logout
            </button>
          </div>
        </Header>

        {/* Content */}
        <Content
  className="content-area overflow-y-auto h-full"
  onClick={() => setOpen(false)}
>
  {children}
</Content>


      </Layout>
    </Layout>
  );
};

export default AdminLayout;
