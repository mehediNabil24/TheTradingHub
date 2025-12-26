"use client";

import React, { useEffect } from "react";
import { Modal, Input, Form } from "antd";
import { toast } from "sonner";
import { useUpdateChooseListMutation } from "@/redux/service/auth/admin/adminApi";


interface ChooseItem {
  id: string;
  title: string;
  description: string;
}

interface ChooseListEditModalProps {
  visible: boolean;
  item: ChooseItem;
  onClose: () => void;
  onSave: (item: ChooseItem) => void;
}

const ChooseListEditModal: React.FC<ChooseListEditModalProps> = ({
  visible,
  item,
  onClose,
  onSave,
}) => {
  const [form] = Form.useForm();
  const [updateChoose, { isLoading }] = useUpdateChooseListMutation();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue(item);
    }
  }, [item, visible, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        id: item.id,
        body: {
          title: values.title,
          description: values.description,
        },
      };

      await updateChoose(payload).unwrap();
      toast.success("Item updated successfully!");
      onSave({ ...item, ...values });
    } catch (err) {
      toast.error("Failed to update item");
      console.error(err);
    }
  };

  return (
    <Modal
      title="Edit Choose List Item"
      open={visible}
      onOk={handleOk}
      confirmLoading={isLoading}
      onCancel={onClose}
      okText="Update"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Please enter the title" }]}
        >
          <Input placeholder="Enter title" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "Please enter the description" }]}
        >
          <Input.TextArea rows={3} placeholder="Enter description" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ChooseListEditModal;
