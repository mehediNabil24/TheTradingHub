/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import React, { useState } from "react"
import { Check } from "lucide-react"
import { toast } from "sonner"

import { useForgatPasswordMutation } from "@/redux/service/auth/authApi"


export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isValid, setIsValid] = useState(false)
  const [sendResetEmail, { isLoading }] = useForgatPasswordMutation()

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmail(value)
    setIsValid(value.includes("@") && value.includes("."))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) {
      toast.error("Please enter a valid email address")
      return
    }

    try {
      const res = await sendResetEmail({ email }).unwrap()
      if (res?.success) {
        toast.success(res.message || "Password reset link sent to your email.")
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Something went wrong. Please try again.")
    }
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#12121c] to-[#1a1a2e] px-4">
      <div className="w-full max-w-md backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.25)] border border-white/10">
        
        {/* Logo & Title */}
        <div className="flex flex-col items-center text-center">
          {/* <Image className="w-[140px] sm:w-[250px]" src={image1} alt="The Trading Hub Logo" /> */}
          <h2 className="text-white text-2xl sm:text-3xl font-semibold mt-10 mb-2">Forgot Your Password?</h2>
          <p className="text-gray-400 text-sm max-w-sm">
            Enter your email address below and we’ll send you instructions to reset your password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-gray-300 font-medium">
              Email address
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="georgiayoung@example.com"
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
              {isValid && email && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Check className="h-5 w-5 text-green-500" />
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid || isLoading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white font-semibold text-base tracking-wide shadow-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Sending..." : "Send Reset Link"}
          </button>

          <p className="text-center text-gray-400 text-sm mt-4">
            Remember your password?{" "}
            <a href="/login" className="text-purple-400 hover:underline">
              Back to login
            </a>
          </p>
        </form>
      </div>
    </div>
  )
}
