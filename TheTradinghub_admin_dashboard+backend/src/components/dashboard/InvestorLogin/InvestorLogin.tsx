/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Table, Button, Space, Spin, ConfigProvider, theme as antdTheme } from "antd";
import { EditOutlined } from "@ant-design/icons";
import InvestorEditModal from "./EditModal";
import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";

interface InvestorRow {
  id: number;
  name: string;
  address: string;
}

const InvestorAddressList: React.FC = () => {
  const { data, isLoading, error } = useGetPrivacyQuery(undefined);

  const [investors, setInvestors] = useState<InvestorRow[]>([
    { id: 1, name: "Investor Login", address: "" },
  ]);
  const [selectedInvestor, setSelectedInvestor] = useState<InvestorRow | null>(null);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // When API returns, update address
  useEffect(() => {
    if (data?.data?.investorLogin) {
      setInvestors([
        {
          id: 1,
          name: "Investor Login",
          address: data.data.investorLogin,
        },
      ]);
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

  const handleUpdate = (updated: InvestorRow) => {
    setInvestors((prev) => prev.map((inv) => (inv.id === updated.id ? updated : inv)));
    setEditModalVisible(false);
    setSelectedInvestor(null);
  };

  const columns = useMemo(
    () => [
      { title: "Name", dataIndex: "name", width: 220 },
      {
        title: "Address",
        dataIndex: "address",
        width: 520,
        render: (url: string) =>
          url ? (
            <a href={url} target="_blank" rel="noreferrer" className="underline break-all">
              {url}
            </a>
          ) : (
            <span className="text-gray-500">—</span>
          ),
      },
      {
        title: "Action",
        width: 120,
        fixed: "right" as const,
        render: (_: any, record: InvestorRow) => (
          <Space>
            <Button
              icon={<EditOutlined />}
              type="primary"
              style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
              onClick={() => {
                setSelectedInvestor(record);
                setEditModalVisible(true);
              }}
            />
          </Space>
        ),
      },
    ],
    []
  );

  if (isLoading) return <Spin tip="Loading investor address..." />;
  if (error) return <p className="text-red-500">Failed to load investor address.</p>;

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
        <h2 className="text-[16px] font-bold mb-4 text-gray-800 dark:text-gray-100">Investor Login Addresses</h2>
        <Table
          scroll={{ x: true }}
          dataSource={investors}
          columns={columns}
          rowKey="id"
          pagination={{}}
          bordered
          size="middle"
        />

        {selectedInvestor && (
          <InvestorEditModal
            visible={isEditModalVisible}
            investor={selectedInvestor}
            onClose={() => setEditModalVisible(false)}
            onSave={handleUpdate}
          />
        )}
      </div>

      {/* Small global tweaks */}
      <style jsx global>{`
        .ant-table { transition: background-color 0.2s ease, color 0.2s ease; }
      `}</style>
    </ConfigProvider>
  );
};

export default InvestorAddressList;
