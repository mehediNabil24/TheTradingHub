// app/products/ReviewEditModal.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { Modal, Input, Form, Avatar } from "antd";


import { toast } from "sonner";
import { useUpdateReviewMutation } from "@/redux/service/auth/review/reviewApi";

interface Review {
  id: string;
  imageUrl?: string | null;
  clientName: string;
  designation: string;
  company: string;
  review: string;
}

interface Props {
  visible: boolean;
  review: Review;
  onClose: () => void;
  onSave: (review: Review) => void;
}

const ReviewEditModal: React.FC<Props> = ({ visible, review, onClose, onSave }) => {
  const [form] = Form.useForm();
  const [imageUrl] = useState<string>(review.imageUrl || ""); // keep for avatar display only
  const [updateReview, { isLoading }] = useUpdateReviewMutation();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      const body = {
        clientName: values.clientName,
        designation: values.designation,
        company: values.company,
        review: values.review,
        // imageUrl is optional, do NOT send it from frontend
      };

      await updateReview({ id: review.id, body }).unwrap();

      toast.success("Review updated successfully!");
      onSave({ ...review, ...values }); // update locally
      form.resetFields();
    } catch (err: any) {
      console.error("Update review error:", err);
      toast.error(err?.data?.message || "Failed to update review");
    }
  };

  return (
    <Modal
      title={review.id ? "Edit Review" : "Add Review"}
      open={visible}
      onOk={handleOk}
      onCancel={onClose}
      okText={isLoading ? "Saving..." : "Save"}
      confirmLoading={isLoading}
    >
      <Form form={form} layout="vertical" initialValues={review}>
        {/* Show current image */}
        <Form.Item label="Reviewer Image">
          <Avatar
            src={imageUrl || undefined}
            size={64}
            style={!imageUrl ? { backgroundColor: `hsl(${Math.random() * 360}, 70%, 50%)` } : {}}
          >
            {!imageUrl && review.clientName?.charAt(0).toUpperCase()}
          </Avatar>
        </Form.Item>

        <Form.Item
          name="clientName"
          label="Reviewer Name"
          rules={[{ required: true, message: "Please enter the name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="designation"
          label="Designation"
          rules={[{ required: true, message: "Please enter the designation" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="company"
          label="Company Name"
          rules={[{ required: true, message: "Please enter the company" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="review"
          label="Review"
          rules={[{ required: true, message: "Please enter the review" }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ReviewEditModal;
