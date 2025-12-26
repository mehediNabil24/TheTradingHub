/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useEffect } from "react";
import { Modal, Input, Space, Button } from "antd";
import { useUpdatePrivacyMutation } from "@/redux/service/auth/privacy/privacyApi";
import { toast } from "sonner";

interface Social {
  id?: string | number;
  name: string;
  link: string;
}

interface Props {
  visible: boolean;
  socials: Social[];
  onClose: () => void;
  onSave: (updatedLinks: Social[]) => void;
}

const SocialEditModal: React.FC<Props> = ({ visible, socials, onClose, onSave }) => {
  const [localSocials, setLocalSocials] = useState<Social[]>([]);
  const [updateSocial, { isLoading }] = useUpdatePrivacyMutation();

  // Initialize local state with props
  useEffect(() => {
    setLocalSocials(socials);
  }, [socials]);

  // Update a single link in local state
  const handleChange = (index: number, value: string) => {
    const updated = [...localSocials];
    updated[index].link = value;
    setLocalSocials(updated);
  };

  // Save all changes to backend
  const handleSave = async () => {
    try {
      // Send payload correctly wrapped in `body` as expected by the mutation
      await updateSocial({ body: { socialLinks: localSocials } }).unwrap();

      toast.success("Social links updated successfully!");
      onSave(localSocials); // update parent component
    } catch (err: any) {
      console.error("Update Social error:", err);
      toast.error(err?.data?.message || "Failed to update social links");
    }
  };

  return (
    <Modal
      title="Edit Social Links"
      open={visible}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={handleSave} loading={isLoading}>
          Save Changes
        </Button>,
      ]}
    >
      <Space direction="vertical" size="middle" className="w-full">
        {localSocials.map((s, idx) => (
          <div key={s.id || idx} className="flex gap-2 items-center">
            <span className="w-24 font-medium">{s.name}</span>
            <Input
              value={s.link}
              onChange={(e) => handleChange(idx, e.target.value)}
              placeholder={`Enter ${s.name} link`}
            />
          </div>
        ))}
      </Space>
    </Modal>
  );
};

export default SocialEditModal;
