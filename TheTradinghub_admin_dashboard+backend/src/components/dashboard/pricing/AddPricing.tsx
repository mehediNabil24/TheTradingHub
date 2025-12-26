'use client';
import { useAddPricingMutation } from "@/redux/service/auth/price/priceApi";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import { useTheme } from "next-themes";

type FormData = {
  equityRange: string;
  productType: string;
  subscription: string;
  basePrice: string;
  additionalLicenses: string;
};

const AddPricingForm: React.FC = () => {
  const { theme } = useTheme();
  const { control, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    defaultValues: {
      equityRange: "",
      productType: "",
      subscription: "",
      basePrice: "",
      additionalLicenses: "",
    },
  });

  const [addPricing, { isLoading }] = useAddPricingMutation();

  const onSubmit = async (data: FormData) => {
    try {
      await addPricing(data).unwrap();
      toast.success("Pricing added successfully!");
      reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add pricing.");
    }
  };

  const inputClass = `w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 ${
    theme === "dark"
      ? "border-gray-600 bg-gray-800 text-white focus:ring-yellow-500"
      : "border-gray-300 bg-white text-gray-900 focus:ring-yellow-500"
  }`;

  const labelClass = `block text-sm font-medium mb-1 ${
    theme === "dark" ? "text-gray-200" : "text-gray-700"
  }`;

  const containerClass = `p-4 rounded-lg shadow-sm transition-colors duration-300 ${
    theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
  }`;

  return (
    <div className={containerClass}>
      <h2 className={`text-[16px]xl font-bold mb-6 transition-colors duration-300 ${theme === "dark" ? "text-white" : "text-gray-800"}`}>Add Pricing</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className={labelClass}>Equity / Account Range <span className="text-red-500">*</span></label>
            <Controller
              name="equityRange"
              control={control}
              rules={{ required: "Equity / Account Range is required" }}
              render={({ field }) => (
                <input {...field} type="text" placeholder="$5,000 - 50,000" className={inputClass} />
              )}
            />
            {errors.equityRange && <p className="text-red-500 text-[16px]s mt-1">{errors.equityRange.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Product Type <span className="text-red-500">*</span></label>
            <Controller
              name="productType"
              control={control}
              rules={{ required: "Product Type is required" }}
              render={({ field }) => (
                <input {...field} type="text" placeholder="FOREX EA" className={inputClass} />
              )}
            />
            {errors.productType && <p className="text-red-500 text-[16px]s mt-1">{errors.productType.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Subscription <span className="text-red-500">*</span></label>
            <Controller
              name="subscription"
              control={control}
              rules={{ required: "Subscription is required" }}
              render={({ field }) => (
                <input {...field} type="text" placeholder="3 Months / Lifetime" className={inputClass} />
              )}
            />
            {errors.subscription && <p className="text-red-500 text-[16px]s mt-1">{errors.subscription.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Base Price <span className="text-red-500">*</span></label>
            <Controller
              name="basePrice"
              control={control}
              rules={{ required: "Base Price is required" }}
              render={({ field }) => (
                <input {...field} type="text" placeholder="$1,000 (2 licenses)" className={inputClass} />
              )}
            />
            {errors.basePrice && <p className="text-red-500 text-[16px]s mt-1">{errors.basePrice.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Additional Licenses / Accounts <span className="text-red-500">*</span></label>
            <Controller
              name="additionalLicenses"
              control={control}
              rules={{ required: "Additional Licenses / Accounts is required" }}
              render={({ field }) => (
                <input {...field} type="text" placeholder="$400 (3-4 licenses)" className={inputClass} />
              )}
            />
            {errors.additionalLicenses && <p className="text-red-500 text-[16px]s mt-1">{errors.additionalLicenses.message}</p>}
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button
            type="button"
            className={`px-4 py-2 rounded-md hover:bg-gray-300 ${theme === "dark" ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-800"}`}
            onClick={() => reset()}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className={`px-4 py-2 rounded-md ${theme === "dark" ? "bg-yellow-500 text-black hover:bg-yellow-600" : "bg-yellow-500 text-black hover:bg-yellow-600"} ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isLoading ? "Submitting..." : "Add Pricing"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPricingForm;
