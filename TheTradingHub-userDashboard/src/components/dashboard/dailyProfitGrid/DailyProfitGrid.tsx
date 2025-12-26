/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface DailyProfitGridProps {
  singleAccount?: any
}

export default function DailyProfitGrid({ singleAccount }: DailyProfitGridProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  // ✅ Extract backend "Days Of Month" data
  const daysOfMonth = singleAccount?.Account?.["Days Of Month"] || {}

  // ✅ Map backend array data: value[0] = profit, value[1] = secondValue
  const profitData = useMemo(() => {
    const mapped: Record<number, { date: number; secondValue?: number; profit?: number }> = {}

    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth() + 1 // JS months are 0-based

    Object.entries(daysOfMonth).forEach(([key, value]) => {
      const parts = key.split(".")
      const year = parseInt(parts[0])
      const month = parseInt(parts[1])
      const day = parseInt(parts[2])

      // ✅ only keep data that matches the selected month + year
      if (year === currentYear && month === currentMonth) {
        mapped[day] = {
          date: day,
          profit:
            Array.isArray(value) && typeof value[0] === "number" ? value[0] : undefined,
          secondValue:
            Array.isArray(value) && typeof value[1] !== "undefined" ? value[1] : undefined,
        }
      }
    })
    return mapped
  }, [daysOfMonth, currentDate])


  const monthNames = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
  ]

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    return new Date(year, month, 1).getDay()
  }

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const goToCurrentMonth = () => {
    setCurrentDate(new Date())
  }

  const getCellColor = (profit: number | undefined) => {
    if (profit === undefined) return "bg-[#1e293b] border-slate-700/50"
    if (profit > 0) return "bg-green-900/40 border-green-600/60"
    return "bg-[#5e1d1d] border-red-600/60"
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDayOfMonth = getFirstDayOfMonth(currentDate)
  const monthName = monthNames[currentDate.getMonth()]
  const year = currentDate.getFullYear()

  const dayCells: (number | null)[] = []
  for (let i = 0; i < firstDayOfMonth; i++) dayCells.push(null)
  for (let day = 1; day <= daysInMonth; day++) dayCells.push(day)

  return (
    <div className="bg-[#181a27] rounded-2xl p-4 sm:p-6 border border-slate-700/50 3xl:p-8 4xl:p-10">
      {/* Header */}
      <div className="flex gap-1 sm:gap-3 items-center justify-start sm:justify-between mb-4 sm:mb-6 3xl:mb-8 4xl:mb-10">
        <div className="flex justify-center items-center">
          <h2 className="text-[14px] mt-[6px] lg:mt-0 sm:text-[18px] xl:text-[18px] font-semibold text-white">
            Daily Profit Grid
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-3 3xl:gap-5 4xl:gap-6">
          <button
            aria-label="Previous month"
            onClick={previousMonth}
            className="p-1 sm:p-2 hover:bg-slate-700/50 rounded-lg transition-colors 3xl:p-3 4xl:p-4"
          >
            <ChevronLeft className="w-5 h-5 text-white 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7" />
          </button>

          <span className="text-white fe text-[10px] sm:text-[15px] font-medium min-w-[80px] sm:min-w-[140px] text-center capitalize">
            {monthName} {year}
          </span>

          <button
            aria-label="Next month"
            onClick={nextMonth}
            className="p-1 sm:p-2 hover:bg-slate-700/50 rounded-lg transition-colors 3xl:p-3 4xl:p-4"
          >
            <ChevronRight className="w-5 h-5 text-white 3xl:w-6 3xl:h-6 4xl:w-7 4xl:h-7" />
          </button>

          <button
            onClick={goToCurrentMonth}
            className="px-3 py-2 sm:px-4 sm:py-2 bg-slate-700/50 hover:bg-slate-700 text-[12px] sm:text-[15px] text-white rounded-lg transition-colors 3xl:px-5 3xl:py-3 4xl:px-6 4xl:py-4"
          >
            This Month
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="overflow-x-auto md:overflow-x-hidden overflow-y-hidden -mx-2 sm:mx-0">
        <div className="min-w-[700px] sm:min-w-0">
          <div className="grid grid-cols-7 gap-x-2 gap-y-3 sm:gap-3 3xl:gap-x-4 3xl:gap-y-5 4xl:gap-x-6 4xl:gap-y-6">
            {/* Day headers */}
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="text-center border-slate-700/50 border rounded text-white font-semibold py-2 sm:py-3 text-[11px] sm:text-[14px]"
              >
                {day}
              </div>
            ))}

            {/* Day cells */}
            {dayCells.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="h-10 sm:h-20 md:h-24 xl:h-28 3xl:h-32 4xl:h-36" />
              }

              const dayData = profitData[day]
              const cellColor = getCellColor(dayData?.profit)

              return (
                <div
                  key={day}
                  className={`h-20 sm:h-24 md:h-26 xl:h-26 rounded-xl border-2 p-2 sm:p-3 flex flex-col justify-between ${cellColor} transition-transform md:hover:scale-105 3xl:h-32 4xl:h-36 3xl:p-4 4xl:p-5`}
                >
                  <div className="flex justify-end">
                    <span className="text-white text-sm sm:text-base md:text-lg 3xl:text-xl 4xl:text-2xl">
                      {day}
                    </span>
                  </div>

                  {dayData && (
                    <div className="text-left">
                      <div className="text-white/80 text-[10px] sm:text-xs mb-0.5 sm:mb-1 xl:text-base">
                        {dayData.secondValue !== undefined ? dayData.secondValue : ""}
                      </div>
                      <div
                        className={`text-xs sm:text-sm ${
                          dayData.profit && dayData.profit > 0 ? "text-white" : "text-white"
                        } 3xl:text-base 4xl:text-lg`}
                      >
                        {dayData.profit === undefined
                          ? "-"
                          : `$${dayData.profit > 0 ? "" : "-"}${Math.abs(dayData.profit).toFixed(2)}`}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
