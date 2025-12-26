/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { LuEye, LuEyeOff } from "react-icons/lu"
import { toast } from "sonner"
import { useChangePasswordMutation } from "@/redux/service/user/userApi"

export default function ChangePasswordPage() {
  const [showOldPassword, setShowOldPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [email, setEmail] = useState("")
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [changePassword] = useChangePasswordMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation for confirm password
    if (newPassword !== confirmPassword) {
      toast.error("New Password and Confirm Password do not match!")
      return
    }

    try {
      // ✅ Send only what backend expects
      await changePassword({
        email,
        oldPassword,
        newPassword,
      }).unwrap()

      toast.success("Password updated successfully ✅")

      // Reset form
      setEmail("")
      setOldPassword("")
      setNewPassword("")
      setConfirmPassword("")
    } catch (error: any) {
      console.error(error)
      toast.error(error?.data?.message || "Failed to update password")
    }
  }

  return (
    <div className="w-full flex items-center justify-center">
      <div
        className="rounded-3xl w-full max-w-8xl
          border border-gray-500 
          bg-[linear-gradient(149deg,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0)_50%,rgba(153,153,153,0.12)_100%)] 
          shadow-[0_15px_60px_rgba(0,0,0,0.06)] 
          p-[8px] md:p-[48px] 3xl:p-[64px] 4xl:p-[80px]"
      >
        {/* Title */}
        <div className="flex flex-col items-center mb-8 3xl:mb-10 4xl:mb-12 text-center">
          <h1 className="text-[18px] font-semibold text-white mb-2 tracking-wide">
            Change Password 🔐
          </h1>
          <p className="text-gray-400 text-sm xl:text-[14px]">
            Update your account password below
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 3xl:space-y-8 4xl:space-y-10">
          {/* Email */}
          <div className="space-y-2 3xl:space-y-3 4xl:space-y-4">
            <label
              htmlFor="email"
              className="text-sm xl:text-[14px] text-gray-300 font-medium"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 3xl:px-5 4xl:px-6 py-3 3xl:py-4 4xl:py-5 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          {/* Old Password */}
          <div className="space-y-2 3xl:space-y-3 4xl:space-y-4">
            <label
              htmlFor="oldPassword"
              className="text-sm xl:text-[14px] text-gray-300 font-medium"
            >
              Current Password
            </label>
            <div className="relative">
              <input
                id="oldPassword"
                type={showOldPassword ? "text" : "password"}
                placeholder="••••••••"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full px-4 3xl:px-5 4xl:px-6 py-3 3xl:py-4 4xl:py-5 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
              <button
                type="button"
                className="absolute right-3 3xl:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
                onClick={() => setShowOldPassword(!showOldPassword)}
              >
                {showOldPassword ? <LuEyeOff size={22} /> : <LuEye size={22} />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="space-y-2 3xl:space-y-3 4xl:space-y-4">
            <label
              htmlFor="newPassword"
              className="text-sm xl:text-[14px] text-gray-300 font-medium"
            >
              New Password
            </label>
            <div className="relative">
              <input
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 3xl:px-5 4xl:px-6 py-3 3xl:py-4 4xl:py-5 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
              <button
                type="button"
                className="absolute right-3 3xl:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <LuEyeOff size={22} /> : <LuEye size={22} />}
              </button>
            </div>
          </div>

          {/* Confirm Password (frontend only) */}
          <div className="space-y-2 3xl:space-y-3 4xl:space-y-4">
            <label
              htmlFor="confirmPassword"
              className="text-sm xl:text-[14px] text-gray-300 font-medium"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 3xl:px-5 4xl:px-6 py-3 3xl:py-4 4xl:py-5 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
              <button
                type="button"
                className="absolute right-3 3xl:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <LuEyeOff size={22} /> : <LuEye size={22} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white font-semibold text-base tracking-wide shadow-lg hover:opacity-90 transition-all"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  )
}
