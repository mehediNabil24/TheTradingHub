"use client";

import SuperAdminLayout from "@/components/shared/layout/admin-dashboard-layout/AdminLayout";
import React from "react";
import { ThemeProvider } from "next-themes";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const layout = ({ children }: AdminLayoutProps) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
      <SuperAdminLayout>{children}</SuperAdminLayout>
    </ThemeProvider>
  );
};

export default layout;
