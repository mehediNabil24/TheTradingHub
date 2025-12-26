/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { LuEye, LuEyeOff } from "react-icons/lu"
import { toast } from "sonner"
import { useRouter, useSearchParams } from "next/navigation"

import { useResetPasswordMutation } from "@/redux/service/auth/authApi"

export default function SetNewPassword() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const searchParams = useSearchParams()
  const token = searchParams?.get("token") || ""
  const router = useRouter()

  const [resetPass, { isLoading }] = useResetPasswordMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!password || !confirmPassword) {
      toast.error("Please fill in both fields")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    try {
      const res = await resetPass({ token, newPassword: confirmPassword }).unwrap()
      if (res?.success) {
        toast.success(res?.message)
        setPassword("")
        setConfirmPassword("")
        router.push("/")
      } else {
        toast.error(res?.message || "Something went wrong")
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Something went wrong")
      console.error(err)
    }
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#12121c] to-[#1a1a2e] px-4">
      <div className="w-full max-w-md backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.25)] border border-white/10">
        
        {/* Logo & Title */}
        <div className="flex flex-col items-center text-center">
          {/* <Image className="w-[140px] sm:w-[250px]" src={image1} alt="The Trading Hub Logo" /> */}
          <h1 className="text-white text-2xl sm:text-3xl font-semibold mt-10 tracking-wide">
            Set New Password
          </h1>
          <p className="text-gray-400 text-sm mt-3">
            Please do not share your password with anyone. Thank you!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 mt-10">
          {/* New Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm text-gray-300 font-medium">
              New Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
              >
                {showPassword ? <LuEyeOff size={20} /> : <LuEye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm text-gray-300 font-medium">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
              >
                {showConfirmPassword ? <LuEyeOff size={20} /> : <LuEye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white font-semibold text-base tracking-wide shadow-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>

          {/* Back to Login */}
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-sm text-purple-400 hover:text-purple-300 hover:underline transition"
            >
              Back to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
