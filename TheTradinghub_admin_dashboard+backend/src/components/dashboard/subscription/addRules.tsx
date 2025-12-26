/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { useAddRuleMutation } from "@/redux/service/auth/rule/ruleApi";
import React, { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";

const AddSubscriptionRules: React.FC = () => {
  const { theme } = useTheme();
  const [rules, setRules] = useState<string[]>([""]);
  const [addRule, { isLoading }] = useAddRuleMutation();

  const handleChange = (index: number, value: string) => {
    const updatedRules = [...rules];
    updatedRules[index] = value;
    setRules(updatedRules);
  };

  const addField = () => {
    setRules([...rules, ""]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      for (const rule of rules) {
        if (rule.trim()) {
          await addRule({ rule }).unwrap();
        }
      }
      toast.success("Subscription rules added successfully!");
      setRules([""]); // reset form
    } catch (err: any) {
      console.error("Add rule error:", err);
      toast.error(err?.data?.message || "Failed to add subscription rules.");
    }
  };

  return (
    <div
      className={`p-4 rounded-lg transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-[16px]xl font-bold mb-6 transition-colors duration-300">
        Add Subscription Rules
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {rules.map((rule, index) => (
          <div key={index}>
            <label className="block text-sm font-medium mb-1 transition-colors duration-300">
              Subscription Rule {index + 1} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={rule}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder="Enter subscription rule"
              className={`w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors duration-300 ${
                theme === "dark" ? "border-gray-700 bg-gray-800 text-white" : "border-gray-300 bg-white text-gray-900"
              }`}
              required
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addField}
          className={`px-4 py-2 rounded-md hover:bg-gray-300 transition-colors duration-300 ${
            theme === "dark"
              ? "bg-gray-700 text-white hover:bg-gray-600"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          + Add More Field
        </button>

        <div className="flex justify-end gap-3 mt-4">
          <button
            type="submit"
            className={`px-4 py-2 rounded-md transition-colors duration-300 ${
              theme === "dark"
                ? "bg-yellow-600 text-black hover:bg-yellow-500"
                : "bg-[#FFB833] text-black hover:bg-yellow-700"
            } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Subscription Rules"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSubscriptionRules;
