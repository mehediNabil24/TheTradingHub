/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  ConfigProvider,
  theme as antdTheme,
} from "antd";
import { FaEdit } from "react-icons/fa";
import { toast } from "sonner";
import JoditEditor from "jodit-react";
import {
  useGetHomeQuery,
  useUpdateHomeMutation,
} from "@/redux/service/auth/admin/adminApi";

const FaqSection = () => {
  const { data, refetch } = useGetHomeQuery(undefined);

  const aboutData =
    data?.data?.find((item: any) => item.sectionType === "faqSection") ||
    null;

  const [updateAbout] = useUpdateHomeMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const contentEditorRef = useRef(null);
  const titleEditorRef = useRef(null);

  // ⭐ Detect dark mode
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsDark(root.classList.contains("dark"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  // ⭐ Open modal and load data
  const handleEdit = (item: any) => {
    form.setFieldsValue({
      title: item?.title || "",
      content: item?.content || "",
    });
    setIsModalOpen(true);
  };

  // ⭐ Submit update
  const handleUpdate = async () => {
    try {
      const values = await form.validateFields();

      const body = {
        sectionType: "faqSection",
        title: values.title,
        content: values.content,
      };

      await updateAbout({ id: aboutData?.id, body }).unwrap();

      toast.success("FAQ section updated successfully");
      setIsModalOpen(false);
      form.resetFields();
      refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Update failed");
    }
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
          render: (val: any) => {
        if (!val) return "—";
        const stripped = val.replace(/<[^>]+>/g, "");
        return stripped;
      },
    },
    {
      title: "Content",
      dataIndex: "content",
      key: "content",
      render: (text: string) => {
        if (!text) return null;
        const stripped = text.replace(/<[^>]+>/g, "");
        const words = stripped.split(/\s+/);
        const short = words.length > 50 ? words.slice(0, 50).join(" ") + "..." : stripped;
        return <div style={{ maxWidth: "300px" }}>{short}</div>;
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: any) => (
        <Button icon={<FaEdit />} onClick={() => handleEdit(record)}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: { colorPrimary: "#FFA600" },
      }}
    >
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
          FAQ Section
        </h2>

        <Table
          columns={columns}
          dataSource={aboutData ? [aboutData] : []}
          pagination={false}
          rowKey="id"
          className="shadow-sm rounded-lg overflow-hidden"
        />

        {/* ⭐ Modal ALWAYS light */}
        <ConfigProvider
          theme={{
            algorithm: antdTheme.defaultAlgorithm,
            token: { colorBgBase: "#ffffff", colorTextBase: "#000000" },
          }}
        >
          <Modal
            title="Update FAQ Section"
            open={isModalOpen}
            onOk={handleUpdate}
            onCancel={() => {
              setIsModalOpen(false);
              form.resetFields();
            }}
            okText="Update"
            cancelText="Cancel"
            width={800}
          >
            <Form layout="vertical" form={form}>
              {/* Title field with Jodit Editor */}
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: "Title is required" }]}
              >
                <div className="bg-white p-2 rounded-md">
                  <JoditEditor
                    ref={titleEditorRef}
                    value={form.getFieldValue("title") || ""}
                    onBlur={(newContent) => form.setFieldsValue({ title: newContent })}
                  />
                </div>
              </Form.Item>

              {/* Content field */}
              <Form.Item
                name="content"
                label="Content"
                rules={[{ required: true, message: "Content is required" }]}
              >
                <div className="bg-white p-2 rounded-md">
                  <JoditEditor
                    ref={contentEditorRef}
                    value={form.getFieldValue("content") || ""}
                    onBlur={(newContent) => form.setFieldsValue({ content: newContent })}
                  />
                </div>
              </Form.Item>
            </Form>
          </Modal>
        </ConfigProvider>
      </div>
    </ConfigProvider>
  );
};

export default FaqSection;
