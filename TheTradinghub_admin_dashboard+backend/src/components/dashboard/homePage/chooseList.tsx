/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useAddChooseListMutation } from "@/redux/service/auth/admin/adminApi";
import React, { useState } from "react";
import { toast } from "sonner";


interface ChooseItem {
  title: string;
  description: string;
}

const AddChooseListForm: React.FC = () => {
  const [list, setList] = useState<ChooseItem[]>([
    { title: "", description: "" },
  ]);

  const [addChooseList, { isLoading }] = useAddChooseListMutation();

  // Handle input change
  const handleChange = (
    index: number,
    field: keyof ChooseItem,
    value: string
  ) => {
    const updated = [...list];
    updated[index][field] = value;
    setList(updated);
  };

  // Add more fields
  const addField = () => {
    setList([...list, { title: "", description: "" }]);
  };

  // Form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      for (const item of list) {
        await addChooseList(item).unwrap();
      }

      toast.success("Choose List added successfully!");
      setList([{ title: "", description: "" }]);
    } catch (err: any) {
      console.error("Add Choose List error:", err);
      toast.error(err?.data?.message || "Failed to submit data");
    }
  };

  return (
    <div className="p-4 rounded-lg bg-white dark:bg-gray-800 transition-colors duration-300">
      <h2 className="text-[16px] font-bold text-gray-800 dark:text-white mb-6">
        Add Choose List Items
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {list.map((item, index) => (
          <div key={index} className="grid grid-cols-1 gap-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                Title {index + 1} <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={item.title}
                onChange={(e) =>
                  handleChange(index, "title", e.target.value)
                }
                placeholder="Enter title"
                className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md 
                dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                Description {index + 1} <span className="text-red-500">*</span>
              </label>

              <textarea
                rows={3}
                value={item.description}
                onChange={(e) =>
                  handleChange(index, "description", e.target.value)
                }
                placeholder="Enter description"
                className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md 
                dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>
          </div>
        ))}

        {/* Add More Button */}
        <button
          type="button"
          onClick={addField}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md 
          hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          + Add More
        </button>

        {/* Submit */}
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-yellow-500 dark:bg-yellow-400 text-black rounded-md 
            hover:bg-yellow-600 dark:hover:bg-yellow-500 disabled:opacity-50 transition-colors"
          >
            {isLoading ? "Submitting..." : "Submit Choose List"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddChooseListForm;
