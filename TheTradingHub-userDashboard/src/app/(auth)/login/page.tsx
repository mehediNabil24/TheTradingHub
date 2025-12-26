/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { LuEye, LuEyeOff } from "react-icons/lu"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useLoginUserMutation } from "@/redux/service/auth/authApi"
import { useAppDispatch } from "@/redux/hooks/hooks"
import { setUser } from "@/redux/features/auth"
import Cookies from "js-cookie"
import Image from "next/image"
import image1 from "@/assets/logo/Asset 3 1.png"

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [userLogin, { isLoading }] = useLoginUserMutation()

  const togglePasswordVisibility = () => setShowPassword(!showPassword)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      toast.error("Please enter both email and password")
      return
    }

    try {
      const response = await userLogin({ email, password }).unwrap()

      if (response?.token && response?.user) {
        const { user, token } = response

        Cookies.set("token", token)
        dispatch(setUser({ user, accessToken: token, refreshToken: token }))

        toast.success("Login successful!")
        router.push("/dashboard")
      } else {
        toast.error("Invalid login response")
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Login failed. Please try again.")
    }
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#12121c] to-[#1a1a2e] px-4">
      <div className="w-full max-w-md backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.25)] border border-white/10">
        
        {/* Logo & Title */}
        <div className="flex flex-col items-center text-center">
          <Image className="w-[140px] sm:w-[250px]" src={image1} alt="The Trading Hub Logo" />
          <p className="text-gray-400 text-sm mt-14 text-center">
            Enter your credentials to access your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-gray-300 font-medium">
              Email address
            </label>
            <input
              id="email"
              type="email"
              placeholder="georgiayoung@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm text-gray-300 font-medium">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c2c] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <LuEyeOff size={20} /> : <LuEye size={20} />}
              </button>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right mt-2">
              <button
                type="button"
                onClick={() => router.push("/forgetPassword")}
                className="text-sm text-purple-400 hover:text-purple-300 hover:underline transition"
              >
                Forgot your password?
              </button>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex items-start space-x-2">
            <input
              id="terms"
              type="checkbox"
              required
              className="mt-1 rounded border-gray-600 text-purple-500 bg-transparent focus:ring-purple-500"
            />
            <label htmlFor="terms" className="text-[11px] text-gray-400 leading-relaxed">
              By continuing, you agree to our{" "}
              <a href="https://thetradinghub.com/terms" className="text-purple-400 hover:underline">Terms</a> and{" "}
              <a href="https://thetradinghub.com/privacy" className="text-purple-400 hover:underline">Privacy Policy</a>. <br />
              Unauthorized use of this system is prohibited.
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#5B9FED] to-[#A855F7] text-white font-semibold text-base tracking-wide shadow-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Logging in..." : "Log in"}
          </button>
        </form>
      </div>
    </div>
  )
}
