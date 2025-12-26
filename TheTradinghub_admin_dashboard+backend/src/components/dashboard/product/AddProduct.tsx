/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import { useAddProductMutation } from "@/redux/service/auth/product/ProductApi";
import { useTheme } from "next-themes";

type FormData = {
  date: string;
  productName: string;
  monthlyAvg: string;
  dailyAvg: string;
  equityStopLoss: string;
  avgTradeLength: string;
  description: string;
};

const AddProductForm: React.FC = () => {
  const { theme } = useTheme();

  const { control, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    defaultValues: {
      date: new Date().toISOString().slice(0, 10), // auto-fill today in YYYY-MM-DD
      productName: "",
      monthlyAvg: "",
      dailyAvg: "",
      equityStopLoss: "",
      avgTradeLength: "",
      description: "",
    },
  });

  const [addProduct, { isLoading }] = useAddProductMutation();

const onSubmit = async (data: FormData) => {
  try {
    // ✅ Convert date to UTC-safe format
    const safeDate = new Date(data.date + "T00:00:00").toISOString().slice(0, 10);

    const payload = {
      date: safeDate, // ✅ safe, timezone-proof
      name: data.productName,
      description: data.description,
      monthlyAvg: parseFloat(data.monthlyAvg) || 0,
      dailyAvg: parseFloat(data.dailyAvg) || 0,
      equityStopLoss: parseFloat(data.equityStopLoss) || 0,
      avgTradeLength: data.avgTradeLength,
    };

    await addProduct(payload).unwrap();
    toast.success("Product added successfully!");

    reset({
      ...data,
      date: new Date().toISOString().slice(0, 10),
    });
  } catch (error: any) {
    toast.error(error?.data?.message || "Failed to add product.");
  }
};


  // Common input classes for dark/light mode
  const inputClass = `w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 ${
    theme === "dark"
      ? "bg-gray-800 border-gray-700 text-gray-200 focus:ring-yellow-500"
      : "bg-white border-gray-300 text-gray-900 focus:ring-blue-500"
  }`;

  const labelClass = `block text-sm font-medium mb-1 ${
    theme === "dark" ? "text-gray-200" : "text-gray-700"
  }`;

  return (
    <div className={`p-4 rounded-lg shadow-sm transition-colors duration-300 ${
      theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white text-gray-900"
    }`}>
      <h2 className="text-[16px] font-bold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Top row: Date + Product Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              Date <span className="text-red-500">*</span>
            </label>
            <Controller
              name="date"
              control={control}
              rules={{ required: "Date is required" }}
              render={({ field }) => (
                <input {...field} type="date" className={inputClass} />
              )}
            />
            {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}
          </div>

          <div>
            <label className={labelClass}>
              Product Name <span className="text-red-500">*</span>
            </label>
            <Controller
              name="productName"
              control={control}
              rules={{ required: "Product Name is required" }}
              render={({ field }) => (
                <input {...field} type="text" placeholder="Enter product name" className={inputClass} />
              )}
            />
            {errors.productName && <p className="text-red-500 text-sm mt-1">{errors.productName.message}</p>}
          </div>
        </div>

        {/* Middle row: Monthly Avg, Daily Avg, Equity Stop Loss, Avg Trade Length */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["monthlyAvg", "dailyAvg", "equityStopLoss", "avgTradeLength"].map((field) => (
            <div key={field}>
              <label className={labelClass}>
                {field === "monthlyAvg" ? "Monthly Avg (%)" :
                 field === "dailyAvg" ? "Daily Avg (%)" :
                 field === "equityStopLoss" ? "Equity Stop Loss (%)" :
                 "Avg Trade Length"}
              </label>
              <Controller
                name={field as keyof FormData}
                control={control}
                render={({ field: controllerField }) => (
                  <input
                    {...controllerField}
                    type={field !== "avgTradeLength" ? "number" : "text"}
                    placeholder={field === "avgTradeLength" ? "e.g. 3 days" : `e.g. 12.5`}
                    className={inputClass}
                  />
                )}
              />
            </div>
          ))}
        </div>

        {/* Description */}
        <div>
          <label className={labelClass}>Description</label>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                placeholder="Enter product description"
                className={inputClass}
                rows={5}
              />
            )}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className={`px-3 py-1.5 rounded-md hover:bg-gray-300 ${
              theme === "dark" ? "bg-gray-700 text-gray-200" : "bg-gray-200 text-gray-800"
            }`}
            onClick={() => reset()}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-3 py-1.5 rounded-md hover:bg-yellow-600 ${
              theme === "dark" ? "bg-yellow-500 text-black" : "bg-[#FFB833] text-black"
            }`}
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProductForm;
