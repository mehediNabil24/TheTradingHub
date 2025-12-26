/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";

import { useTheme } from "next-themes";
import { useAddAdminMutation } from "@/redux/service/auth/admin/adminApi";
import { Eye, EyeOff } from "lucide-react"; // 👁️ icons

type FormData = {
  email: string;
  password: string;
};

const AddSubadminForm: React.FC = () => {
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [addSubadmin, { isLoading }] = useAddAdminMutation();

  const onSubmit = async (data: FormData) => {
    try {
      await addSubadmin(data).unwrap();
      toast.success("Subadmin added successfully!");
      reset();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to add subadmin.");
    }
  };

  // Common input classes for dark/light mode
  const inputClass = `w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 pr-10 ${
    theme === "dark"
      ? "bg-gray-800 border-gray-700 text-gray-200 focus:ring-yellow-500"
      : "bg-white border-gray-300 text-gray-900 focus:ring-blue-500"
  }`;

  const labelClass = `block text-sm font-medium mb-1 ${
    theme === "dark" ? "text-gray-200" : "text-gray-700"
  }`;

  return (
    <div
      className={`p-4 rounded-lg shadow-sm transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-[16px] font-bold mb-4">Add Subadmin</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <div>
          <label className={labelClass}>
            Email <span className="text-red-500">*</span>
          </label>
          <Controller
            name="email"
            control={control}
            rules={{ required: "Email is required" }}
            render={({ field }) => (
              <input {...field} type="email" placeholder="Enter email" className={inputClass} />
            )}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password with eye toggle */}
        <div>
          <label className={labelClass}>
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Controller
              name="password"
              control={control}
              rules={{ required: "Password is required" }}
              render={({ field }) => (
                <input
                  {...field}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className={inputClass}
                />
              )}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className={`px-3 py-1.5 rounded-md hover:bg-gray-300 ${
              theme === "dark"
                ? "bg-gray-700 text-gray-200"
                : "bg-gray-200 text-gray-800"
            }`}
            onClick={() => reset()}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-3 py-1.5 rounded-md hover:bg-yellow-600 ${
              theme === "dark"
                ? "bg-yellow-500 text-black"
                : "bg-[#FFB833] text-black"
            }`}
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Subadmin"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSubadminForm;
