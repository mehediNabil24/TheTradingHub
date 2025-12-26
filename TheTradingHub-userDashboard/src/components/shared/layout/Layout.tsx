/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { ReactNode, useState } from "react";

import logo from "@/assets/logo/Asset 3 1.png";
import type { MenuProps } from "antd";
import { Layout, Menu } from "antd";
import Image from "next/image";
import Link from "next/link";
import { MenuOutlined } from "@ant-design/icons"; // 👈 hamburger icon

const { Content, Sider } = Layout;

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

  const [selectedKey, setSelectedKey] = useState("/dashboard");

  const handleClick = ({ key }: any) => {
    setSelectedKey(key);
    setOpen(false); // close sidebar after menu click
  };

  return (
    <Layout style={{ height: "100vh" }}>
      {/* Sidebar */}
      <Sider
        width={250}
        collapsed={false}
        className={`!overflow-y-auto !fixed lg:!static h-full z-50 transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0`}
        style={{
          background:
            "linear-gradient(90deg, rgba(9,9,20,1) 0%, rgba(33,33,45,0.95) 100%)",
        }}
      >
        <Link
          href="/dashboard"
          className="flex justify-center items-center mt-4 py-3  mb-4"
        >
          <Image className="w-[110px]"  src={logo} alt="logo" />
        </Link>

        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={handleClick}
          items={menu}
          style={{
            background: "transparent",
            fontWeight: "500",
            color: "white",
          }}
          inlineIndent={16}
          rootClassName="custom-sidebar"
        />
      </Sider>

      {/* Overlay (mobile only) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main Content */}
      <Layout>
        {/* Mobile/Tablet Topbar with Hamburger */}
        <div className="flex items-center justify-between p-4 bg-[#090914] text-white lg:hidden">
          <MenuOutlined
            onClick={() => setOpen(!open)}
            className="text-2xl cursor-pointer"
          />
          <Link href="/dashboard" className="flex justify-center items-center">
            <Image className="w-[100px]" src={logo} alt="logo" />
          </Link>
        </div>

        <Content
          className="!overflow-y-auto !overflow-x-hidden"
          style={{ height: "100%", background: "#080815" }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
