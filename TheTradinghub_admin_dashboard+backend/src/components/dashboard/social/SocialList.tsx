/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Table, Button, Spin, ConfigProvider, theme as antdTheme } from "antd";
import { EditOutlined } from "@ant-design/icons";

import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";
import SocialEditModal from "./SocialEdit";

interface Social {
  id?: string | number;
  name: string;
  link: string;
}

const SocialIconList: React.FC = () => {
  const { data, isLoading, error } = useGetPrivacyQuery(undefined);
  const [socials, setSocials] = useState<Social[]>([]);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Populate socials from API response
  useEffect(() => {
    if (data?.data?.socialLinks) {
      const formatted = data.data.socialLinks.map((s: any, idx: number) => ({
        id: s.id ?? idx,
        name: s.name,
        link: s.link,
      }));
      setSocials(formatted);
    }
  }, [data]);

  // Detect Tailwind/HTML dark class and react to changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  const handleUpdateAll = (updatedLinks: Social[]) => {
    setSocials(updatedLinks);
    setEditModalVisible(false);
  };

  const columns = useMemo(
    () => [
      { title: "Sl.", render: (_: any, __: any, index: number) => index + 1, width: 80 },
      { title: "Social Name", dataIndex: "name", width: 220 },
      { title: "Address", dataIndex: "link", width: 420, render: (url: string) => (
        <a href={url} target="_blank" rel="noreferrer" className="underline">
          {url}
        </a>
      ) },
    ],
    []
  );

  if (isLoading) return <Spin tip="Loading social links..." />;
  if (error) return <p className="text-red-500">Failed to load social links.</p>;

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#FFA600",
          borderRadius: 10,
        },
        components: {
          Table: {
            borderColor: isDark ? "#303030" : "#E5E7EB",
            headerBg: isDark ? "#141414" : "#fafafa",
            headerColor: isDark ? "#e5e7eb" : "#111827",
            rowHoverBg: isDark ? "#1f1f1f" : "#f5f5f5",
          },
        },
      }}
    >
      <div className="rounded-xl ">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[16px] font-bold text-gray-800 dark:text-gray-100">Social Icon List</h2>
          <Button
            type="primary"
            icon={<EditOutlined />}
            style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
            onClick={() => setEditModalVisible(true)}
          >
            Edit All Links
          </Button>
        </div>

        <Table scroll={{ x: true }} dataSource={socials} columns={columns} rowKey="id" bordered size="middle" />

        <SocialEditModal
          visible={isEditModalVisible}
          socials={socials}
          onClose={() => setEditModalVisible(false)}
          onSave={handleUpdateAll}
        />
      </div>

      {/* Small global tweaks */}
      <style jsx global>{`
        .ant-table { transition: background-color 0.2s ease, color 0.2s ease; }
      `}</style>
    </ConfigProvider>
  );
};

export default SocialIconList;
