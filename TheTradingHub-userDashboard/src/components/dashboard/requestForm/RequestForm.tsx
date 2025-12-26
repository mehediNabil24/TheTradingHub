/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useForm } from "react-hook-form"
import { ChevronDown, ArrowRight } from "lucide-react"
import { useMemo, useState, useEffect } from "react"
import { useAddDropDownFormMutation, useGetDropDownQuery, useGetMeQuery } from "@/redux/service/user/userApi"
import { toast } from "sonner"

type FormData = {
  [key: string]: string
}

type RequestType = "NEW" | "UPDATE" | "DELETE" | ""

export function RequestForm() {
  const { data: meData } = useGetMeQuery({})
  const { data: dropdownData } = useGetDropDownQuery({}) // fetch all dropdown fields

  const numberOfForms = meData?.user?.numberOfBox || 1

  // Track request types for each form
  const [requestTypes, setRequestTypes] = useState<RequestType[]>(
    Array(numberOfForms).fill("")
  )

  // Broker options from API — ascending order by orderIndex
  const brokerOptions = useMemo(() => {
    if (!dropdownData?.user) return [];
    return dropdownData.user
      .filter((item: any) => item.fildType === "BROKER" && item.isShow)
      .sort((a: any, b: any) => a.orderIndex - b.orderIndex)
      .map((item: any) => item.fieldValue);
  }, [dropdownData]);

  // EA options from API — ascending order by orderIndex
  const eaOptions = useMemo(() => {
    if (!dropdownData?.user) return [];
    return dropdownData.user
      .filter((item: any) => item.fildType === "EA" && item.isShow)
      .sort((a: any, b: any) => a.orderIndex - b.orderIndex)
      .map((item: any) => item.fieldValue);
  }, [dropdownData]);

  // SERVER options from API — ascending order by orderIndex
  const serverOptions = useMemo(() => {
    if (!dropdownData?.user) return [];
    return dropdownData.user
      .filter((item: any) => item.fildType === "SERVER" && item.isShow)
      .sort((a: any, b: any) => a.orderIndex - b.orderIndex)
      .map((item: any) => item.fieldValue);
  }, [dropdownData]);

  const { register, handleSubmit, reset, formState: { } } = useForm<FormData>()
  const [addDropdownForm, { isLoading }] = useAddDropDownFormMutation()

  // Update request types when numberOfForms changes
  useEffect(() => {
    setRequestTypes(Array(numberOfForms).fill(""))
  }, [numberOfForms])

  // Handle request type change
  const handleRequestTypeChange = (index: number, value: RequestType) => {
    const newRequestTypes = [...requestTypes]
    newRequestTypes[index] = value
    setRequestTypes(newRequestTypes)
  }

  const onSubmit = async (data: FormData) => {
    try {
      const payload = Array.from({ length: numberOfForms }, (_, i) => {
        const index = i + 1;
        const requestType = data[`requestType${index}`] as RequestType;

        if (!requestType) return null;

        return {
          requestType:
            requestType === "NEW"
              ? "NEW_ACCOUNT"
              : requestType === "UPDATE"
              ? "UPDATE_ACCOUNT"
              : "DELETE_ACCOUNT",
          customerName: data[`customerName${index}`] || "",
          server: data[`server${index}`] || "",
          brokder: data[`broker${index}`] || "",
          accountNumber: data[`accountNumber${index}`] || "",
          accountPassword: data[`accountPassword${index}`] || "",
          ea: data[`ea${index}`] || "",
          comments: data[`comments${index}`] || "",
        };
      }).filter(Boolean);

      if (payload.length === 0) {
        toast.error("Please select at least one request type", { className: "text-base" });
        return;
      }

      await addDropdownForm(payload).unwrap();
      toast.success("Form submitted successfully!", { className: "text-base" });

      reset();
      setRequestTypes(Array(numberOfForms).fill(""));
    } catch (err: any) {
      const errorMessage =
        err?.data?.message || err?.data || err?.error || "Failed to submit form";
      console.error("Form submission error:", err);
      toast.error(errorMessage, { className: "text-base" });
    }
  };

const FormCard = ({ index }: { index: number }) => {
  const formIndex = index - 1;
  const requestTypeValue = requestTypes[formIndex];
  const isRequired = requestTypeValue !== "";

  const renderDropdown = (label: string, fieldName: string, options: string[], defaultOption: string) => (
    <div className="flex items-center justify-between gap-6 3xl:gap-10 4xl:gap-12">
      <label className="text-white text-[14px] font-semibold xl:text-[14px] tracking-wide w-[40%]">
        {label}{isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative w-2/3">
        <select
          {...register(`${fieldName}${index}`, { required: isRequired })}
          className="w-full bg-[#2a2d4a] text-white text-sm px-4 py-2.5 3xl:py-3 4xl:py-4 rounded-full appearance-none cursor-pointer border border-white/10 focus:outline-none focus:border-white/20"
          defaultValue=""
        >
          <option value="" disabled className="text-gray-400">
            {options.length > 0 ? `Select ${label}` : defaultOption}
          </option>
          {options.map((option: string) => (
            <option key={option} value={option} className="text-white">{option}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 3xl:w-5 3xl:h-5 4xl:w-6 4xl:h-6 text-white/60 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <div className="rounded-[20px] border-[0.5px] border-[rgba(137,168,176,0.36)] bg-gradient-to-r from-[rgba(137,168,176,0.15)] to-[rgba(255,255,255,0)] backdrop-blur-[60px] p-6 space-y-5 3xl:p-10 4xl:p-12 3xl:space-y-8 4xl:space-y-10">

      {/* REQUEST TYPE */}
      <div className="flex items-center justify-between gap-6 3xl:gap-10 4xl:gap-12">
        <label className="text-white text-[14px] font-semibold xl:text-[14px] tracking-wide w-[40%]">REQUEST TYPE</label>
        <div className="relative w-2/3">
          <select
            {...register(`requestType${index}`, {
              required: false,
              onChange: (e) => handleRequestTypeChange(formIndex, e.target.value as RequestType)
            })}
            className="w-full bg-[#2a2d4a] text-gray-400 text-sm px-4 py-2.5 3xl:py-3 4xl:py-4 rounded-full appearance-none cursor-pointer border border-white/10 focus:outline-none focus:border-white/20"
            defaultValue=""
          >
            <option value="" disabled className="text-gray-400">Select Request Type</option>
            <option value="NEW">NEW</option>
            <option value="UPDATE">UPDATE</option>
            <option value="DELETE">DELETE</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 3xl:w-5 3xl:h-5 4xl:w-6 4xl:h-6 text-white/60 pointer-events-none" />
        </div>
      </div>

      {/* CUSTOMER NAME */}
      <div className="flex items-center justify-between gap-6 3xl:gap-10 4xl:gap-12">
        <label className="text-white text-[14px] font-semibold xl:text-[14px] tracking-wide w-[40%]">
          CUSTOMER NAME {isRequired && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
          {...register(`customerName${index}`, { required: isRequired })}
          type="text"
          className="w-2/3 bg-transparent text-white text-sm px-0 py-2 3xl:py-3 4xl:py-4 border-b border-white/20 focus:outline-none focus:border-white/40 placeholder:text-white/30"
        />
      </div>

      {/* BROKER */}
      {renderDropdown("BROKER", "broker", brokerOptions, "PLEXYTRADE")}

      {/* SERVER */}
      {renderDropdown("SERVER", "server", serverOptions, "DEFAULT_SERVER")}

      {/* ACCOUNT NUMBER */}
      <div className="flex items-center justify-between gap-6 3xl:gap-10 4xl:gap-12">
        <label className="text-white text-[14px] font-semibold xl:text-[14px] tracking-wide w-[40%]">
          ACCOUNT NUMBER {isRequired && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
          {...register(`accountNumber${index}`, { required: isRequired })}
          type="text"
          className="w-2/3 bg-transparent text-white text-sm px-0 py-2 3xl:py-3 4xl:py-4 border-b border-white/20 focus:outline-none focus:border-white/40 placeholder:text-white/30"
        />
      </div>

      {/* ACCOUNT PASSWORD */}
      <div className="flex items-center justify-between gap-6 3xl:gap-10 4xl:gap-12">
        <label className="text-white text-[14px] font-semibold xl:text-[14px] tracking-wide w-[40%]">
          ACCOUNT PASSWORD {isRequired && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
          {...register(`accountPassword${index}`, { required: isRequired })}
          type="password"
          className="w-2/3 bg-transparent text-white text-sm px-0 py-2 3xl:py-3 4xl:py-4 border-b border-white/20 focus:outline-none focus:border-white/40 placeholder:text-white/30"
        />
      </div>

      {/* EA */}
      {renderDropdown("EA", "ea", eaOptions, "PROFITPULSE")}

      {/* COMMENTS */}
      <div className="flex items-center justify-between gap-6 3xl:gap-10 4xl:gap-12">
        <label className="text-white text-[14px] font-semibold xl:text-[14px] tracking-wide w-[40%]">COMMENTS</label>
        <input
          {...register(`comments${index}`)}
          type="text"
          className="w-2/3 bg-transparent text-white text-sm px-0 py-2 3xl:py-3 4xl:py-4 border-b border-white/20 focus:outline-none focus:border-white/40 placeholder:text-white/30"
        />
      </div>

      {/* Broker note */}
      <p className="text-white/60 text-xs mt-2 italic">
        Please refer to broker email sent to you when you created your account to complete this form.
      </p>
    </div>
  );
};



  return (
    <div className="w-full max-w-8xl mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 3xl:gap-10 4xl:gap-12">
          {Array.from({ length: numberOfForms }, (_, i) => (
            <FormCard key={i} index={i + 1} />
          ))}
        </div>

        <p className="text-white text-sm leading-relaxed">
          We process all requests in order they are received to ensure fairness and quality of service. 
          Most requests are completed within 24 hours. <br /> We truly appreciate your patience and understanding.
        </p>

        <div className="flex justify-center">
          <button
            type="submit"
            disabled={isLoading}
            className={`px-12 py-3 text-[12px] md:text-sm ${isLoading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"} bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white font-semibold rounded-full flex items-center gap-3 transition-opacity uppercase tracking-wide shadow-lg shadow-blue-500/20`}
          >
            {isLoading ? "SUBMITTING..." : "SUBMIT"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  )
}
