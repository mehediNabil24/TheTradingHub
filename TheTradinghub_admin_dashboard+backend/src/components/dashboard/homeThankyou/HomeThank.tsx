/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef } from "react";
import { Modal, Form, Button } from "antd";
import { toast } from "sonner";
import JoditEditor from "jodit-react";
import { useGetHomeThankyouQuery, useUpdateHomeThankyouMutation } from "@/redux/service/auth/admin/adminApi";



const HomeThankYou = () => {
  const { data, refetch } = useGetHomeThankyouQuery({});

  // Take the first item from API response
  const thankYouData = data?.data?.[0] || null;

  const [updateSection] = useUpdateHomeThankyouMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const editorRef = useRef(null);

  // Open modal and load content
  const handleEdit = () => {
    form.setFieldsValue({
      content: thankYouData?.content || "",
    });
    setIsModalOpen(true);
  };

  // Submit updated content
  const handleUpdate = async () => {
    try {
      const values = await form.validateFields();

      const body = {
        content: values.content,
      };

      await updateSection({
        id: thankYouData?.id,
        body,
      }).unwrap();

      toast.success("Thank You content updated successfully!");
      setIsModalOpen(false);
      form.resetFields();
      refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Update failed");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Thank You Page</h2>

      <div className="border p-4 rounded-md shadow-sm mb-4 max-w-3xl">
        <div
          dangerouslySetInnerHTML={{ __html: thankYouData?.content || "" }}
          className="prose dark:prose-invert"
        />
      </div>

      <Button
        type="primary"
        onClick={handleEdit}
        style={{ backgroundColor: "#FFA600", border: "none", color: "black" }}
      >
        Edit Content
      </Button>

      <Modal
        title="Update Thank You Content"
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
          <Form.Item
            name="content"
            label="Content"
            rules={[{ required: true, message: "Content is required" }]}
          >
            <JoditEditor
              ref={editorRef}
              value={form.getFieldValue("content") || ""}
              onBlur={(newContent) => form.setFieldsValue({ content: newContent })}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default HomeThankYou;
