/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import image1 from "@/assets/test2.png"
import image2 from "@/assets/test1.png"
import image3 from "@/assets/test3.png"
import image4 from "@/assets/test4.png"
import { TrendingUp } from "lucide-react"
import Image from "next/image"

interface StatCardsProps {
  singleAccount?: any
  dateFilter?: string // 'today' | 'week' | 'month' | '' (All)
}

export default function StatCards({ singleAccount, dateFilter = "" }: StatCardsProps) {
  // Pick correct data block based on date filter
  let history =
    dateFilter === "today"
      ? singleAccount?.Account?.["Today History Data"]
      : dateFilter === "week"
      ? singleAccount?.Account?.["Last Week History Data"]
      : dateFilter === "month"
      ? singleAccount?.Account?.["Current Month History Data"]
      : dateFilter === "last_month"
      ? singleAccount?.Account?.["Last Month History Data"]
      : singleAccount?.Account?.["All History Data"]

  history = history || {}

  // Helper to handle missing or invalid values
  const safeValue = (value: any) => (value === undefined || value === null ? "N/A" : value)

  // Helper to get numeric value even if it has $ or other symbols
  const getNumericValue = (value: any) => {
    if (value === undefined || value === null) return 0
    const num = Number(String(value).replace(/[^0-9.-]+/g, ""))
    return isNaN(num) ? 0 : num
  }

  // Determine color dynamically
  const getColorClass = (value: any) => (getNumericValue(value) >= 0 ? "text-green-500" : "text-red-500")

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full 3xl:gap-6 4xl:gap-8">
      {/* NET PROFITS Card */}
      <div className="relative rounded-2xl overflow-hidden border border-gray-800 min-h-[180px] 3xl:min-h-[200px] 4xl:min-h-[320px]">
        <div className="absolute inset-0">
          <Image src={image1.src} width={400} height={400} alt="background" className="w-full h-full object-fill" />
        </div>
        <div className="absolute inset-0"></div>

        <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 py-6">
          <h3 className="text-white text-[14px] md:text-[16px] xl:text-[18px] font-bold tracking-wide text-center">
            NET PROFITS
          </h3>

          <div className="flex flex-col sm:flex-row flex-1 items-center justify-center gap-2">
            <span className="text-white text-[14px] md:text-[12px] xl:text-[17px] 2xl:text-[20px]">
              Total Trades: {safeValue(history["Total Trades"])}
            </span>
            <span className={`${getColorClass(history["Net Profits"])} text-[12px] xl:text-[13px] 2xl:text-[16px] flex items-center gap-1`}>
              <TrendingUp className={`w-4 h-4 ${getColorClass(history["Net Profits"])}`} />
              {safeValue(history["Net Profits"])}
            </span>
          </div>
        </div>
      </div>

      {/* WIN RATE & TRADES Card */}
      <div className="relative rounded-2xl overflow-hidden border border-gray-800 min-h-[240px]">
        <div className="absolute inset-0">
          <Image src={image2.src} width={400} height={400} alt="background" className="w-full h-full object-fill" />
        </div>
        <div className="absolute inset-0"></div>

        <div className="relative z-10 flex h-full flex-col items-center justify-start px-4 py-6 space-y-4">
          <h3 className="text-white text-[14px] md:text-[16px] xl:text-[18px] font-bold tracking-wide text-center">
            WIN RATE & TRADES
          </h3>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-green-500 rounded-full"></div>
              <span className="text-gray-400 text-base">Win Rate:</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500 text-[12px] md:text-[20px] font-semibold">
                {safeValue(history["Win Rate"])}
              </span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6L5 9L10 3"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-white text-[10px] sm:text-sm 2xl:text-base font-medium">
                Wins: {safeValue(history["Wins"])}
              </span>
            </div>
            <span className="text-gray-600">|</span>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M3 3L9 9M3 9L9 3"
                    stroke="red"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-white text-[10px] sm:text-sm 2xl:text-base font-medium">
                Losses: {safeValue(history["Losses"])}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* DD & RECOVERY Card */}
      <div className="relative rounded-2xl overflow-hidden border border-gray-800 min-h-[240px]">
        <div className="absolute inset-0">
          <Image width={400} height={400} src={image3.src} alt="background" className="w-full h-full object-fill" />
        </div>
        <div className="absolute inset-0"></div>

        <div className="relative z-10 flex h-full flex-col items-center justify-start px-4 py-6 space-y-4">
          <h3 className="text-white text-[14px] md:text-[16px] xl:text-[18px] font-bold tracking-wide text-center">
            DD & RECOVERY
          </h3>
          <div className="space-y-2 ">
            <div className="xl:mb-4">
              <span className="text-white font-semibold 2xl:text-[18px] ">Max Drawdown: </span>
              <span className={getColorClass(history["Maximum DD"]) + " text-base"}>
                {safeValue(history["Maximum DD"])}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-white text-[10px] xl:text-[12px] 2xl:text-[14px]">Drawdown %: </span>
                <span className={getColorClass(history["Maximum DD %"]) + " text-[10px] xl:text-[12px]"}>
                  {safeValue(history["Maximum DD %"])}
                </span>
              </div>
              <div>
                <span className="text-white text-[10px] xl:text-[12px] 2xl:text-[14px]">Recovery Factor: </span>
                <span className={getColorClass(history["Recovery Factor"]) + " text-[10px] xl:text-[12px]"}>
                  {safeValue(history["Recovery Factor"])}
                </span>
              </div>
            </div>
          
          </div>
        </div>
      </div>

      {/* TRADE SCORE Card */}
      <div className="relative rounded-2xl overflow-hidden border border-gray-800 min-h-[240px]">
        <div className="absolute inset-0">
          <Image height={400} width={400} src={image4.src} alt="background" className="w-full h-full object-fill" />
        </div>
        <div className="absolute inset-0"></div>

        <div className="relative z-10 flex h-full flex-col items-center justify-start px-4 py-6 space-y-4">
          <h3 className="text-white text-[14px]  md:text-[16px] xl:text-[18px] font-bold tracking-wide text-center">
            TRADE SCORE
          </h3>
          <div className="space-y-3">
          <div className="mb-4">
  <span className="text-white font-semibold 2xl:text-[18px]">Quality Score: </span>
  {/* Add a line break only for mobile */}
  <br className="block sm:hidden" />
  <span className={getColorClass(history["Quality Score"])}>
    {safeValue(history["Quality Score"])}
  </span>
</div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span className="text-white text-[10px]xl:text-[12px] 2xl:text-[14px] ">Profit Factor: </span>
                <span className={getColorClass(history["Profit Factor"]) + " text-[10px] xl:text-[12px]"}>
                  {safeValue(history["Profit Factor"])}
                </span>
              </div>
              <div className="flex items-center flex-col xl:flex-row">
                <span className="text-white text-[10px] xl:text-[12px] 2xl:text-[14px]">Expectancy: </span>
                <TrendingUp className={`w-4 h-4 ${getColorClass(history["Expectancy"])}`} />
                <span className={`${getColorClass(history["Expectancy"])} text-[10px] xl:text-[12px]`}>
                  {safeValue(history["Expectancy"])}
                </span>
              </div>
              <div>
                <span className="text-white text-[10px] xl:text-[12px] 2xl:text-[14px]">Avg Win: </span>
                <span className={getColorClass(history["Avg Win"]) + " text-[10px] xl:text-[12px]"}>
                  {safeValue(history["Avg Win"])}
                </span>
              </div>
              <div>
                <span className="text-white text-[10px] xl:text-[12px] 2xl:text-[14px]">Avg Loss: </span>
                <span className={getColorClass(history["Avg Loss"]) + " text-[10px] xl:text-[12px]"}>
                  {safeValue(history["Avg Loss"])}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
