/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";
import { useForm } from "react-hook-form";
import { Upload, ArrowRight, X } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { useAddContactMutation } from "@/redux/service/user/userApi"; // ✅ Adjust path as needed
import { useRouter } from "next/navigation";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string[];
  message: string;
};

export function ContactForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [fileName, setFileName] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // ✅ RTK Mutation Hook
  const [addContact, { isLoading }] = useAddContactMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    setFileName(file ? file.name : "");

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    } else {
      setPreviewUrl(null);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileName("");
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (data: FormData) => {
    console.log("✅ Raw form data from react-hook-form:", data);

    const contactData = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      subject: data.subject || [],
      message: data.message,
    };

    const formData = new FormData();
    formData.append("data", JSON.stringify(contactData));

    // Append file
    if (selectedFile) {
      formData.append("image", selectedFile, selectedFile.name);
    }

    try {
      await addContact(formData).unwrap();
      toast.success("Contact submitted successfully!");

      // Reset form
      reset();
      removeFile();
      const response = await addContact(formData).unwrap();
localStorage.setItem("thankyouTemplate", response.template);


      router.push("/dashboard/thankYou")
    } catch (error: any) {
      console.error("💥 Submission failed:", error);
      const errorMessage =
        error?.data?.message || error?.data || "Failed to submit contact form";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="w-full max-w-8xl">
      <div
        className="rounded-3xl border border-gray-500
        bg-[linear-gradient(149deg,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0)_50%,rgba(153,153,153,0.12)_100%)]
        shadow-[0_15px_60px_rgba(0,0,0,0.06)]
        p-[8px] md:p-[48px] 3xl:p-[64px] 4xl:p-[80px]"
      >
        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          <div className="grid grid-cols-2 gap-x-12 gap-y-8 3xl:gap-x-16 3xl:gap-y-10 4xl:gap-x-20 4xl:gap-y-12">
            {/* FIRST NAME */}
            <div className="flex flex-col gap-3">
              <label className="text-white text-sm font-semibold uppercase">
                FIRST NAME
              </label>
              <input
                {...register("firstName", { required: true })}
                type="text"
                className="bg-transparent border-b border-white/20 text-white pb-2 outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* LAST NAME */}
            <div className="flex flex-col gap-3">
              <label className="text-white text-sm font-semibold uppercase">
                LAST NAME
              </label>
              <input
                {...register("lastName", { required: true })}
                type="text"
                className="bg-transparent border-b border-white/20 text-white pb-2 outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-3">
              <label className="text-white text-sm font-semibold uppercase">
                EMAIL
              </label>
              <input
                {...register("email", { required: true })}
                type="email"
                className="bg-transparent border-b border-white/20 text-white pb-2 outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* PHONE */}
            <div className="flex flex-col gap-3">
              <label className="text-white text-sm font-semibold uppercase">
                PHONE
              </label>
              <input
                {...register("phone")}
                type="tel"
                className="bg-transparent border-b border-white/20 text-white pb-2 outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* SUBJECT */}
            <div className="flex flex-col gap-4">
              <label className="text-white text-sm font-semibold uppercase">
                SUBJECT
              </label>
              <div className="flex flex-col gap-3">
                {["EA INQUIRY", "FEEDBACK", "OTHER"].map((subject) => (
                  <label
                    key={subject}
                    className="flex items-center gap-3 text-white cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={subject}
                      {...register("subject")}
                      className="w-5 h-5 bg-transparent border-2 border-white/40 rounded appearance-none cursor-pointer transition-all checked:border-white checked:bg-white/20 relative before:content-['✓'] before:absolute before:text-white before:font-bold before:text-base before:left-[2px] before:top-[-1px] before:opacity-0 checked:before:opacity-100"
                    />
                    <span className="text-sm">{subject}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* MESSAGE */}
            <div className="flex flex-col gap-3">
              <label className="text-white text-sm font-semibold uppercase">
                MESSAGE
              </label>
              <textarea
                {...register("message", { required: true })}
                placeholder="Field"
                rows={6}
                className="bg-transparent border-b border-white/20 text-white pb-2 outline-none focus:border-white/40 transition-colors placeholder:text-white/30 resize-none"
              />
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between mt-12">
            {/* Upload File */}
           {/* Upload File */}
<div className="flex flex-col md:flex-row items-center gap-4 mb-8 md:mb-0">
  <div className="flex items-center gap-4">
    <label className="text-white text-sm font-medium cursor-pointer">
      Click here UPLOAD FILE:
    </label>

    <label className="w-16 h-16 border-2 border-dashed border-white/40 rounded-lg flex items-center justify-center cursor-pointer hover:border-white/60 transition-colors relative overflow-hidden">
      <Upload className="w-6 h-6 text-white/60" />
      <input
        type="file"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*,application/pdf"
      />
    </label>

    {/* ✅ Image Preview */}
    {/* ✅ File Preview */}
{selectedFile && (
  <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-white/20 flex items-center justify-center">
    {selectedFile.type.startsWith("image/") && previewUrl ? (
      <img
        src={previewUrl}
        alt="Preview"
        className="w-full h-full object-cover"
      />
    ) : (
      <div className="text-white text-xs text-center px-1">
        {selectedFile.name.length > 10
          ? selectedFile.name.slice(0, 10) + "..."
          : selectedFile.name}
      </div>
    )}
    <button
      type="button"
      onClick={removeFile}
      className="absolute top-1 right-1 bg-black/60 rounded-full p-1 hover:bg-black/80 transition"
    >
      <X className="w-4 h-4 text-white" />
    </button>
  </div>
)}


    {/* ✅ File name (optional) */}
    {fileName && !previewUrl && (
      <span className="text-white/60 text-sm">{fileName}</span>
    )}
  </div>

  {/* ✅ New text under upload */}
{/* Supported file types and max size */}
<p className="text-white/50 text-xs mt-2 md:mt-0">
  Supported file types: PNG, JPEG, JPG, GIF, PDF.<br /> Maximum file size: 10 MB.
</p>

</div>
 


            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`px-12 py-3 text-sm ${
                isLoading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
              } bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white font-semibold rounded-full flex items-center gap-3 transition-opacity uppercase tracking-wide shadow-lg shadow-blue-500/20`}
            >
              {isLoading ? "SUBMITTING..." : "SUBMIT"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
