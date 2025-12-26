/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { Modal, Input, Button } from "antd";
import { useUpdatePrivacyMutation } from "@/redux/service/auth/privacy/privacyApi";
import { toast } from "sonner";

interface InvestorEditModalProps {
  visible: boolean;
  investor: { id: number; name: string; address: string };
  onClose: () => void;
  onSave: (updated: { id: number; name: string; address: string }) => void;
}

const InvestorEditModal: React.FC<InvestorEditModalProps> = ({
  visible,
  investor,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(investor.name);
  const [address, setAddress] = useState(investor.address);

  const [updatePrivacy, { isLoading }] = useUpdatePrivacyMutation();

  useEffect(() => {
    setName(investor.name);
    setAddress(investor.address);
  }, [investor]);

  const handleSave = async () => {
    try {
      await updatePrivacy({
        body: { investorLogin: address },
      }).unwrap();

      toast.success("Investor login address updated successfully!");
      onSave({ ...investor, name, address });
      onClose();
    } catch (err: any) {
      console.error("Update failed:", err);
      toast.error(err?.data?.message || "Failed to update investor address");
    }
  };

  return (
    <Modal
      title="Edit Investor Address"
      open={visible}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button
          key="save"
          type="primary"
          onClick={handleSave}
          loading={isLoading}
        >
          Save
        </Button>,
      ]}
    >
      <div className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Investor Address</label>
          <Input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter investor login URL"
          />
        </div>
      </div>
    </Modal>
  );
};

export default InvestorEditModal;
