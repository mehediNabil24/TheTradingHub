/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import Select, { StylesConfig } from "react-select";
import { useAddNotificationMutation, useGetAllUserQuery } from "@/redux/service/auth/user/userApi";


const SendNotification: React.FC = () => {
  const { theme } = useTheme();
  const [notificationText, setNotificationText] = useState("");
  const [recipient, setRecipient] = useState<"all" | "user">("all");
  const [selectedUsers, setSelectedUsers] = useState<{ value: string; label: string }[]>([]);
  const [isSending, setIsSending] = useState(false);

  // Fetch users
  const { data, isLoading, error } = useGetAllUserQuery({});
  const users = data?.user || [];

  // Transform for react-select
  const userOptions = users.map((user: any) => ({
    value: user.email,
    label: user.email,
  }));

  // Add notification mutation
  const [addNotification] = useAddNotificationMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!notificationText.trim()) {
      toast.error("Notification text cannot be empty.");
      return;
    }

    if (recipient === "user" && selectedUsers.length === 0) {
      toast.error("Please select at least one user.");
      return;
    }

    try {
      setIsSending(true);

      // Prepare payloads
      const payloads =
        recipient === "all"
          ? users.map((u: any) => ({ senderEmail: u.email, message: notificationText }))
          : selectedUsers.map((u) => ({ senderEmail: u.value, message: notificationText }));

      // Send notifications sequentially (or you can use Promise.all for parallel)
      for (const payload of payloads) {
        await addNotification(payload).unwrap();
      }

      toast.success("Notification sent successfully!");
      setNotificationText("");
      setRecipient("all");
      setSelectedUsers([]);
    } catch (err: any) {
      console.error("Send notification error:", err);
      toast.error("Failed to send notification.");
    } finally {
      setIsSending(false);
    }
  };

  // React-select custom styles
  const customSelectStyles: StylesConfig = {
    control: (provided) => ({
      ...provided,
      backgroundColor: theme === "dark" ? "#1f2937" : "#fff",
      borderColor: theme === "dark" ? "#374151" : "#d1d5db",
      color: theme === "dark" ? "#fff" : "#111827",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: theme === "dark" ? "#1f2937" : "#fff",
      color: theme === "dark" ? "#fff" : "#111827",
    }),
    menuList: (provided) => ({
      ...provided,
      maxHeight: "300px",
      overflowY: "auto",
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: theme === "dark" ? "#374151" : "#e5e7eb",
      color: theme === "dark" ? "#fff" : "#111827",
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: theme === "dark" ? "#fff" : "#111827",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused
        ? theme === "dark"
          ? "#374151"
          : "#f3f4f6"
        : theme === "dark"
        ? "#1f2937"
        : "#fff",
      color: theme === "dark" ? "#fff" : "#111827",
    }),
  };

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p>Error loading users</p>;

  return (
    <div
      className={`p-6 rounded-lg transition-colors duration-300 shadow-md ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-lg font-bold mb-6">Send Notification</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Notification Text <span className="text-red-500">*</span>
          </label>
          <textarea
            value={notificationText}
            onChange={(e) => setNotificationText(e.target.value)}
            placeholder="Enter notification text"
            className={`w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors duration-300 ${
              theme === "dark"
                ? "border-gray-700 bg-gray-800 text-white"
                : "border-gray-300 bg-white text-gray-900"
            }`}
            rows={4}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Send To <span className="text-red-500">*</span>
          </label>
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value as "all" | "user")}
            className={`w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors duration-300 ${
              theme === "dark"
                ? "border-gray-700 bg-gray-800 text-white"
                : "border-gray-300 bg-white text-gray-900"
            }`}
          >
            <option value="all">All Users</option>
            <option value="user">Specific Users</option>
          </select>
        </div>

        {recipient === "user" && (
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Users <span className="text-red-500">*</span>
            </label>
            <Select
              options={userOptions}
              value={selectedUsers}
              onChange={(selected) => setSelectedUsers(selected as any)}
              isMulti
              placeholder="Select users..."
              styles={customSelectStyles}
            />
          </div>
        )}

        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={isSending}
            className={`px-4 py-2 rounded-md font-medium transition-colors duration-300 ${
              theme === "dark"
                ? "bg-yellow-600 text-black hover:bg-yellow-500"
                : "bg-[#FFB833] text-black hover:bg-yellow-700"
            } ${isSending ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isSending ? "Sending..." : "Send Notification"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SendNotification;
