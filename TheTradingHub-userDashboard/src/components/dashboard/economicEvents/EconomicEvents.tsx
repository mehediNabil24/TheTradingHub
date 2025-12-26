/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect, useRef } from "react"
import { Skeleton } from "antd"
import { ArrowRight, ArrowUp } from "lucide-react"
import { useGetEcoNewsEventQuery } from "@/redux/service/halo/haloAPi"

export function EconomicEvents() {
  const { data, isLoading, isError, refetch } = useGetEcoNewsEventQuery({})
  const [showAll, setShowAll] = useState(false)

  // Auto-refresh setup
  const refreshTimeout = useRef<NodeJS.Timeout | null>(null)

  const autoRefresh = async () => {
    try {
      await refetch()
    } catch (error) {
      console.error("Error refreshing EconomicEvents:", error)
    } finally {
      refreshTimeout.current = setTimeout(autoRefresh, 5000)
    }
  }

  useEffect(() => {
    autoRefresh()
    return () => {
      if (refreshTimeout.current) clearTimeout(refreshTimeout.current)
    }
  }, [])

const getImpactColors = (impact: string) => {
  const normalized = impact?.trim().toLowerCase()

  switch (normalized) {
    case "low":
      return { circle: "bg-emerald-500", text: "text-emerald-500", badge: "bg-emerald-500" }
    case "medium":
      return { circle: "bg-orange-500", text: "text-orange-500", badge: "bg-orange-500" }
    case "high":
      return { circle: "bg-red-500", text: "text-red-500", badge: "bg-red-500" }
    default:
      return { circle: "bg-gray-400", text: "text-gray-400", badge: "bg-gray-400" }
  }
}


  // 🟢 Loading State
  if (isLoading) {
    return (
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#2a2d4a] p-6 3xl:p-8 4xl:p-10 shadow-[4px_4px_33px_0_rgba(0,0,0,0.05)] [backdrop-filter:blur(20px)]"
        style={{
          background:
            "var(--deshboard, linear-gradient(90deg, rgba(137,168,176,0.15) 0%, rgba(255,255,255,0.00) 100%))",
        }}
      >
        <h2 className="text-white text-[18px] xl:text-[20px] font-semibold mb-6 3xl:mb-8 4xl:mb-10">
          Economic Events for Today
        </h2>
        <div className="space-y-4 3xl:space-y-6 4xl:space-y-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-2 rounded-xl bg-white/5">
              <Skeleton active paragraph={{ rows: 2 }} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 🔴 Error State
  if (isError || !data?.data) {
    return <div className="text-center text-red-500">Failed to load economic events.</div>
  }

  // 🧩 Transform API Data
  const events = data.data.map((item: any, index: number) => ({
    id: index,
    datetime: item.event_time,
    event: item.event,
    impact: item.importance as "Low" | "Medium" | "High",
    symbol: item.symbol,
  }))

  const visibleEvents = showAll ? events : events.slice(0, 15)

  return (
    <div
      className="w-full max-w-2xl rounded-2xl border border-[#2a2d4a] p-6 3xl:p-8 4xl:p-10 shadow-[4px_4px_33px_0_rgba(0,0,0,0.05)] [backdrop-filter:blur(20px)]"
      style={{
        background:
          "var(--deshboard, linear-gradient(90deg, rgba(137,168,176,0.15) 0%, rgba(255,255,255,0.00) 100%))",
      }}
    >
      <h2 className="text-white text-[18px] xl:text-[20px] font-semibold mb-6 3xl:mb-8 4xl:mb-10">
        Economic Events for Today
      </h2>

      <div className="space-y-4 3xl:space-y-6 4xl:space-y-8">
        {visibleEvents.map((event: any) => {
          const colors = getImpactColors(event.impact)
          return (
            <div key={event.id} className="flex items-start gap-3 3xl:gap-4 4xl:gap-6">
              <div
                className={`w-2 h-2 3xl:w-3 3xl:h-3 4xl:w-4 4xl:h-4 rounded-full ${colors.circle} mt-1.5 flex-shrink-0`}
              />

              <div className="flex-1 min-w-0">
                <div className="text-white text-sm xl:text-[14px]">{event.datetime}</div>
                <div className="text-white text-sm xl:text-[14px]">- {event.event}</div>
                <div className={`text-xs 3xl:text-sm 4xl:text-base ${colors.text} mt-0.5`}>
                  Impact: {event.impact}
                </div>
                <div className="text-gray-400 text-xs mt-1">Symbol: {event.symbol}</div>
              </div>

              <div
                className={`${colors.badge} text-white text-[11px] px-3 py-1 3xl:px-4 3xl:py-1.5 4xl:px-5 4xl:py-2 rounded-full flex-shrink-0`}
              >
                {event.impact}
              </div>
            </div>
          )
        })}
      </div>

      {/* 👇 View All / Show Less Toggle */}
      {events.length > 15 && (
        <div className="flex justify-end mt-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-1 text-gray-400 hover:text-white text-xs sm:text-sm 3xl:text-base 4xl:text-lg transition"
          >
            {showAll ? (
              <>
                Show Less <ArrowUp className="w-4 h-4" />
              </>
            ) : (
              <>
                View All <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
