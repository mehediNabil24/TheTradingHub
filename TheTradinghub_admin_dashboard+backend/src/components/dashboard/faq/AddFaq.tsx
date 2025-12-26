/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from "react";
import { toast } from "sonner";
import { useAddFaqMutation } from "@/redux/service/auth/faq/faqApi";

interface QA {
  question: string;
  answer: string;
}

const AddQAForm: React.FC = () => {
  const [qaList, setQaList] = useState<QA[]>([{ question: "", answer: "" }]);
  const [addFaq, { isLoading }] = useAddFaqMutation();

  const handleChange = (index: number, field: keyof QA, value: string) => {
    const updated = [...qaList];
    updated[index][field] = value;
    setQaList(updated);
  };

  const addField = () => {
    setQaList([...qaList, { question: "", answer: "" }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      for (const qa of qaList) {
        await addFaq(qa).unwrap();
      }

      toast.success("Q&A submitted successfully!");
      setQaList([{ question: "", answer: "" }]);
    } catch (err: any) {
      console.error("Add FAQ error:", err);
      toast.error(err?.data?.message || "Failed to submit Q&A");
    }
  };

  return (
    <div className="p-4 rounded-lg bg-white dark:bg-gray-800 transition-colors duration-300">
      <h2 className="text-[16px]xl font-bold text-gray-800 dark:text-white mb-6 transition-colors duration-300">
        Add Questions & Answers
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {qaList.map((qa, index) => (
          <div key={index} className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300">
                Question {index + 1} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={qa.question}
                onChange={(e) => handleChange(index, "question", e.target.value)}
                placeholder="Enter question"
                className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white transition-colors duration-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300">
                Answer {index + 1} <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                value={qa.answer}
                onChange={(e) => handleChange(index, "answer", e.target.value)}
                placeholder="Enter answer"
                className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white transition-colors duration-300"
                required
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addField}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
        >
          + Add More Question
        </button>

        <div className="flex justify-end gap-3 mt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-yellow-500 dark:bg-yellow-400 text-black dark:text-black rounded-md hover:bg-yellow-600 dark:hover:bg-yellow-500 disabled:opacity-50 transition-colors duration-300"
          >
            {isLoading ? "Submitting..." : "Submit Q&A"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddQAForm;
