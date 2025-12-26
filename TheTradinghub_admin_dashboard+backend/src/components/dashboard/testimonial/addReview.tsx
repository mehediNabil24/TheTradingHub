/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef } from "react";
import { toast } from "sonner";
import { useAddReviewMutation } from "@/redux/service/auth/review/reviewApi";
import { useTheme } from "next-themes";
import Image from "next/image";

interface ReviewForm {
	clientName: string;
	designation: string;
	company: string;
	review: string;
	imageFile: File | null;
	imagePreview: string | null;
}

const AddReviewForm: React.FC = () => {
	const { theme } = useTheme();
	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const [formData, setFormData] = useState<ReviewForm>({
		clientName: "",
		designation: "",
		company: "",
		review: "",
		imageFile: null,
		imagePreview: null,
	});

	const [addReview, { isLoading }] = useAddReviewMutation();

	const handleChange = (
		field: keyof ReviewForm,
		value: string | File | null
	) => {
		if (field === "imageFile" && value instanceof File) {
			const previewUrl = URL.createObjectURL(value);
			setFormData((prev) => ({
				...prev,
				imageFile: value,
				imagePreview: previewUrl,
			}));
		} else {
			setFormData((prev) => ({ ...prev, [field]: value }));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		try {
			const payload = new FormData();

			// Append text fields as JSON string
			payload.append(
				"data",
				JSON.stringify({
					clientName: formData.clientName,
					designation: formData.designation,
					company: formData.company,
					review: formData.review,
				})
			);

			// Append file directly
			if (formData.imageFile) {
				payload.append("image", formData.imageFile, formData.imageFile.name);
			}

			// Submit via RTK Query mutation
			await addReview(payload).unwrap();

			toast.success("Review submitted successfully!");

			// Reset form
			setFormData({
				clientName: "",
				designation: "",
				company: "",
				review: "",
				imageFile: null,
				imagePreview: null,
			});

			// Reset file input manually for Safari
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		} catch (err: any) {
			console.error("Add Review error:", err);
			toast.error(err?.data?.message || "Failed to submit review");
		}
	};

	return (
		<div
			className={`p-4 rounded-lg transition-colors duration-300 ${
				theme === "dark"
					? "bg-gray-900 text-white"
					: "bg-gray-100 text-gray-900"
			}`}>
			<h2 className="text-[16px]xl font-bold mb-6">Add Client Review</h2>

			<form
				onSubmit={handleSubmit}
				className="space-y-6"
				encType="multipart/form-data">
				{[
					{ label: "Client Name", field: "clientName", required: true },
					{ label: "Designation", field: "designation", required: true },
					{ label: "Company", field: "company", required: true },
				].map(({ label, field, required }) => (
					<div key={field}>
						<label className="block text-sm font-medium mb-1">
							{label} {required && <span className="text-red-500">*</span>}
						</label>
						<input
							type="text"
							value={formData[field as keyof ReviewForm] as string}
							onChange={(e) =>
								handleChange(field as keyof ReviewForm, e.target.value)
							}
							placeholder={`Enter ${label.toLowerCase()}`}
							className={`w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 ${
								theme === "dark"
									? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-500"
									: "border-gray-300 bg-white text-gray-900 focus:ring-yellow-500"
							}`}
							required={required}
						/>
					</div>
				))}

				<div>
					<label className="block text-sm font-medium mb-1">
						Review <span className="text-red-500">*</span>
					</label>
					<textarea
						rows={3}
						value={formData.review}
						onChange={(e) => handleChange("review", e.target.value)}
						placeholder="Enter review"
						className={`w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 ${
							theme === "dark"
								? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-500"
								: "border-gray-300 bg-white text-gray-900 focus:ring-yellow-500"
						}`}
						required
					/>
				</div>

				<div>
					<label className="block text-sm font-medium mb-1">Upload Image</label>
					<input
						ref={fileInputRef}
						type="file"
						accept="image/*"
						onChange={(e) =>
							handleChange("imageFile", e.target.files?.[0] || null)
						}
						className="w-full mt-1"
					/>
					{formData.imagePreview && (
						<Image
							src={formData.imagePreview}
							alt="Preview"
							className="mt-2 w-24 h-24 object-cover rounded-md border"
							width={96}
							height={96}
						/>
					)}
				</div>

				<div className="flex justify-end gap-3 mt-4">
					<button
						type="submit"
						disabled={isLoading}
						className={`px-4 py-2 rounded-md hover:bg-yellow-600 ${
							isLoading ? "opacity-50 cursor-not-allowed" : ""
						} ${
							theme === "dark"
								? "bg-yellow-500 text-black"
								: "bg-yellow-500 text-black"
						}`}>
						{isLoading ? "Submitting..." : "Submit Review"}
					</button>
				</div>
			</form>
		</div>
	);
};

export default AddReviewForm;
