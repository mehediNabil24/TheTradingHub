"use client";

import React, { useState, useEffect } from "react";
import { Button, Spin } from "antd";
import { EditOutlined } from "@ant-design/icons";
import TermsEditModal from "./TermEdit";
import { toast } from "sonner";
import { useGetPrivacyQuery } from "@/redux/service/auth/privacy/privacyApi";
import { useTheme } from "next-themes";

const TermsPage: React.FC = () => {
  const { theme } = useTheme();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [content, setContent] = useState<string>("");

  const { data, isLoading, isError } = useGetPrivacyQuery({});

  // set the terms content when API loads
  useEffect(() => {
    if (data?.data?.termsAndCondition) {
      setContent(data.data.termsAndCondition);
    }
  }, [data]);

  useEffect(() => {
    if (isError) {
      toast.error("Failed to load terms and conditions");
    }
  }, [isError]);

  const handleUpdated = (newContent: string) => {
    setContent(newContent);
    setIsModalVisible(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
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
      {/* Header with Edit Button */}
      <div className="flex justify-between flex-wrap gap-4 items-center mb-8">
        <h2 className="text-[16px]xl font-bold transition-colors duration-300">
          Terms of Use & Condition of Sale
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

      {/* Content Box */}
      <div
        className={`rounded-md prose max-w-none transition-colors duration-300 ${
          theme === "dark" ? "text-gray-200" : "text-gray-700"
        }`}
        dangerouslySetInnerHTML={{ __html: content }}
      />

      {/* Edit Modal */}
      <TermsEditModal
        visible={isModalVisible}
        content={content}
        onClose={() => setIsModalVisible(false)}
        onUpdated={handleUpdated}
      />
    </div>
  );
};

export default TermsPage;
