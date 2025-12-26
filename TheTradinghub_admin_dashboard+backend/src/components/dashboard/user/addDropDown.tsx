/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { useAddDropDownMutation } from "@/redux/service/auth/user/userApi";

const AddDropdownData: React.FC = () => {
  const { theme } = useTheme();
  const [brokers, setBrokers] = useState<string[]>([""]);
  const [eas, setEAs] = useState<string[]>([""]);
  const [servers, setServers] = useState<string[]>([""]);
  const [isSaving, setIsSaving] = useState(false);

  // RTK Query mutation hook
  const [addDropdownData] = useAddDropDownMutation();
//nabil 
  const handleChange = (
    type: "broker" | "ea" | "server",
    index: number,
    value: string
  ) => {
    if (type === "broker") {
      const updated = [...brokers];
      updated[index] = value;
      setBrokers(updated);
    } else if (type === "ea") {
      const updated = [...eas];
      updated[index] = value;
      setEAs(updated);
    } else {
      const updated = [...servers];
      updated[index] = value;
      setServers(updated);
    }
  };

  const addField = (type: "broker" | "ea" | "server") => {
    if (type === "broker") setBrokers([...brokers, ""]);
    else if (type === "ea") setEAs([...eas, ""]);
    else setServers([...servers, ""]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const brokerList = brokers.filter((b) => b.trim() !== "");
    const eaList = eas.filter((e) => e.trim() !== "");
    const serverList = servers.filter((s) => s.trim() !== "");

    if (
      brokerList.length === 0 &&
      eaList.length === 0 &&
      serverList.length === 0
    ) {
      toast.info("Please add at least one Broker, EA, or Server before saving.");
      setIsSaving(false);
      return;
    }

    try {
      // Combine all dropdown data into one payload
      const payloads = [
        ...brokerList.map((value) => ({
          fildType: "BROKER",
          fieldValue: value,
        })),
        ...eaList.map((value) => ({
          fildType: "EA",
          fieldValue: value,
        })),
        ...serverList.map((value) => ({
          fildType: "SERVER",
          fieldValue: value,
        })),
      ];

      // Send each payload to backend
      await Promise.all(payloads.map((item) => addDropdownData(item).unwrap()));

      toast.success("Dropdown data saved successfully!");
      setBrokers([""]);
      setEAs([""]);
      setServers([""]);
    } catch (error: any) {
      console.error("Error saving dropdown data:", error);
      toast.error(error?.data?.message || "Failed to save dropdown data.");
    } finally {
      setIsSaving(false);
    }
  };

  const renderFields = (
    type: "broker" | "ea" | "server",
    fields: string[]
  ) => (
    <div className="mb-6">
      <h3 className="font-semibold mb-3 text-base capitalize">
        {type === "broker"
          ? "Brokers"
          : type === "ea"
          ? "EAs"
          : "Servers"}
      </h3>
      {fields.map((field, index) => (
        <div key={index} className="mb-2">
          <input
            type="text"
            value={field}
            onChange={(e) => handleChange(type, index, e.target.value)}
            placeholder={`Enter ${type === "broker" ? "Broker" : type === "ea" ? "EA" : "Server"} name`}
            className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors duration-300 ${
              theme === "dark"
                ? "border-gray-700 bg-gray-800 text-white placeholder-gray-400"
                : "border-gray-300 bg-white text-gray-900 placeholder-gray-500"
            }`}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => addField(type)}
        className={`px-4 py-2 rounded-md text-sm transition-colors duration-300 ${
          theme === "dark"
            ? "bg-gray-700 text-white hover:bg-gray-600"
            : "bg-gray-200 text-gray-800 hover:bg-gray-300"
        }`}
      >
        + Add More {type === "broker" ? "Broker" : type === "ea" ? "EA" : "Server"}
      </button>
    </div>
  );

  return (
    <div
      className={`p-6 rounded-lg shadow-md transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-lg font-bold mb-6">Add Dropdown Data</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {renderFields("broker", brokers)}
        {renderFields("ea", eas)}
        {renderFields("server", servers)}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className={`px-5 py-2 rounded-md font-medium transition-colors duration-300 ${
              theme === "dark"
                ? "bg-yellow-600 text-black hover:bg-yellow-500"
                : "bg-[#FFB833] text-black hover:bg-yellow-600"
            } ${isSaving ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isSaving ? "Saving..." : "Save Data"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDropdownData;
