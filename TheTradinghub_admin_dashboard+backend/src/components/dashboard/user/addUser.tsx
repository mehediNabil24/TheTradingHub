/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { Eye, EyeOff } from "lucide-react"; // 👁️ icons
import { useAddUserMutation } from "@/redux/service/auth/user/userApi";

type FormData = {
  name: string;
  email: string;
  password: string;
  accountId: string; // maps to refUserUniquId
};

const AddUser: React.FC = () => {
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [addUser, { isLoading }] = useAddUserMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      accountId: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await addUser({
        name: data.name,
        email: data.email,
        password: data.password,
        refUserUniquId: data.accountId,
      }).unwrap();

      toast.success(`User "${data.name}" added successfully!`);
      reset();
    } catch (error: any) {
      console.error("Error adding user:", error);
      toast.error(error?.data?.message || "Failed to add user");
    }
  };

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
      className={`p-6 rounded-lg shadow-md transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-[16px] font-bold mb-4">Add User</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className={labelClass}>
            Name <span className="text-red-500">*</span>
          </label>
          <Controller
            name="name"
            control={control}
            rules={{ required: "Name is required" }}
            render={({ field }) => (
              <input {...field} type="text" placeholder="Enter name" className={inputClass} />
            )}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>
            Email <span className="text-red-500">*</span>
          </label>
          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            }}
            render={({ field }) => (
              <input {...field} type="email" placeholder="Enter email" className={inputClass} />
            )}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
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
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        {/* Account ID */}
        <div>
          <label className={labelClass}>
            User ID <span className="text-red-500">*</span>
          </label>
          <Controller
            name="accountId"
            control={control}
            rules={{ required: "User ID is required" }}
            render={({ field }) => (
              <input {...field} type="text" placeholder="Enter User ID" className={inputClass} />
            )}
          />
          {errors.accountId && (
            <p className="text-red-500 text-sm mt-1">{errors.accountId.message}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className={`px-3 py-1.5 rounded-md transition-colors ${
              theme === "dark"
                ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
            onClick={() => reset()}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
              theme === "dark"
                ? "bg-yellow-500 text-black hover:bg-yellow-400"
                : "bg-[#FFB833] text-black hover:bg-yellow-600"
            }`}
          >
            {isLoading ? "Adding..." : "Add User"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;
