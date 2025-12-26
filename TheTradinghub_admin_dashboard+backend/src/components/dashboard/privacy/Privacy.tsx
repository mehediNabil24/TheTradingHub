"use client";

import React, { useState, useEffect } from "react";
import { Button, Spin } from "antd";
import { EditOutlined } from "@ant-design/icons";
import PrivacyEditModal from "./EditPrivacy";
import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";
import { useTheme } from "next-themes";
import { toast } from "sonner";

const PrivacyPage: React.FC = () => {
  const { theme } = useTheme();

  const { data, isLoading, isError } = useGetPrivacyQuery({});
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [content, setContent] = useState("");

  useEffect(() => {
    if (data?.data?.privacyPolicy) {
      setContent(data.data.privacyPolicy);
    }
  }, [data]);

  useEffect(() => {
    if (isError) {
      toast.error("Failed to load privacy policy");
    }
  }, [isError]);

  const handleUpdated = (newContent: string) => {
    setContent(newContent);
    setIsModalVisible(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-md transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-[16px]xl font-bold transition-colors duration-300">
          Privacy Policy
        </h2>
        <Button
          icon={<EditOutlined />}
          type="primary"
          style={{
            backgroundColor: "#FFA600",
            color: "black",
            border: "none",
          }}
          onClick={() => setIsModalVisible(true)}
        >
          Edit
        </Button>
      </div>

      {/* Content */}
      <div
        className={`rounded-md prose max-w-none transition-colors duration-300 ${
          theme === "dark" ? "text-gray-200" : "text-gray-700"
        }`}
        dangerouslySetInnerHTML={{ __html: content }}
      />

      {/* Edit Modal */}
      <PrivacyEditModal
        visible={isModalVisible}
        content={content}
        onClose={() => setIsModalVisible(false)}
        onUpdated={handleUpdated}
      />
    </div>
  );
};

export default PrivacyPage;
