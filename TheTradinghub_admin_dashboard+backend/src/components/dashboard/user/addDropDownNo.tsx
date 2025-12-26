/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import Select, { StylesConfig } from "react-select";
import {
    useAddDropDownNoMutation,
  useGetAllUserQuery,
 
} from "@/redux/service/auth/user/userApi";

const DropDownNo: React.FC = () => {
  const { theme } = useTheme();

  const [selectedUsers, setSelectedUsers] = useState<{ value: string; label: string; userId: string }[]>([]);
  const [numberOfBox, setNumberOfBox] = useState<number | "">("");
  const [isSending, setIsSending] = useState(false);

  // Fetch users
  const { data, isLoading, error } = useGetAllUserQuery({});
  const users = data?.user || [];

  // Transform for react-select
  const userOptions = users.map((user: any) => ({
    value: user.email,
    label: user.email,
    userId: user.id, // ✅ assume API gives `id`
  }));

  // Dropdown mutation
  const [addDropdown] = useAddDropDownNoMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!numberOfBox || Number(numberOfBox) <= 0) {
      toast.error("Please enter a valid number of boxes.");
      return;
    }

    if (selectedUsers.length === 0) {
      toast.error("Please select at least one user.");
      return;
    }

    try {
      setIsSending(true);

      const payloads = selectedUsers.map((u) => ({
        userId: u.userId, // ✅ backend requires userId
        numberOfBox: Number(numberOfBox),
      }));

      for (const payload of payloads) {
        await addDropdown(payload).unwrap();
      }

      toast.success("Box count updated successfully!");
      setNumberOfBox("");
      setSelectedUsers([]);
    } catch (err: any) {
      console.error("Dropdown update error:", err);
      toast.error("Failed to update.");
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
      className={`p-6 rounded-lg shadow-md transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-lg font-bold mb-6">Assign Form Count</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div>
          <label className="block text-sm font-medium mb-1">
            Number of Form <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={numberOfBox}
            onChange={(e) => setNumberOfBox(e.target.value ? Number(e.target.value) : "")}
            placeholder="Enter number of boxes"
            className={`w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors duration-300 ${
              theme === "dark"
                ? "border-gray-700 bg-gray-800 text-white"
                : "border-gray-300 bg-white text-gray-900"
            }`}
            required
          />
        </div>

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
            {isSending ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DropDownNo;
