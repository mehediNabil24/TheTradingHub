/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect, useRef } from "react"
import { ArrowDown, ArrowUp, Minus } from "lucide-react"
import { Skeleton } from "antd"
import { useGetNewsEventQuery } from "@/redux/service/halo/haloAPi"

export default function NewsEvents() {
  const { data, isLoading, isError, refetch } = useGetNewsEventQuery({})
  const [showAll, setShowAll] = useState(false)
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())

  // Auto-refresh setup
  const refreshTimeout = useRef<NodeJS.Timeout | null>(null)
  const autoRefresh = async () => {
    try {
      await refetch()
    } catch (error) {
      console.error("Error refreshing NewsEvents:", error)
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

  // 🧩 Map API data into the UI-friendly structure
  const newsEvents =
    data?.data?.map((item: any, index: number) => ({
      id: index,
      time: item.news_time,
      news: item.title,
      trend:
        item.price_direction?.toLowerCase() === "up"
          ? "up"
          : item.price_direction?.toLowerCase() === "down"
          ? "down"
          : "neutral",
      pair: item.symbol,
    })) || []

  const visibleEvents = showAll ? newsEvents : newsEvents.slice(0, 6)

  const renderTrendIcon = (trend: "up" | "down" | "neutral") => {
    const strokeWidth = 3
    if (trend === "up")
      return (
        <ArrowUp
          className="text-green-500 w-3 h-3 sm:w-4 sm:h-4 3xl:w-5 3xl:h-5 4xl:w-6 4xl:h-6"
          strokeWidth={strokeWidth}
        />
      )
    if (trend === "down")
      return (
        <ArrowDown
          className="text-red-500 w-3 h-3 sm:w-4 sm:h-4 3xl:w-5 3xl:h-5 4xl:w-6 4xl:h-6"
          strokeWidth={strokeWidth}
        />
      )
    return (
      <Minus
        className="text-yellow-500 w-3 h-3 sm:w-4 sm:h-4 3xl:w-5 3xl:h-5 4xl:w-6 4xl:h-6"
        strokeWidth={strokeWidth}
      />
    )
  }

  const toggleRowExpansion = (id: number) => {
    const newExpandedRows = new Set(expandedRows)
    if (newExpandedRows.has(id)) {
      newExpandedRows.delete(id)
    } else {
      newExpandedRows.add(id)
    }
    setExpandedRows(newExpandedRows)
  }

  const shouldShowSeeMore = (text: string, maxLength: number = 50) => {
    return text.length > maxLength
  }

  const truncateText = (text: string, maxLength: number = 50) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + "..."
  }

  // 🟢 Loading State with Skeletons
  if (isLoading) {
    return (
      <div className="w-full bg-[#171824] rounded-2xl p-4 sm:p-6 3xl:p-8 4xl:p-10">
        <div className="flex items-center justify-between mb-4 sm:mb-6 3xl:mb-8 4xl:mb-10">
          <h2 className="text-[18px] xl:text-[30px] 3xl:text-[34px] 4xl:text-[38px] font-semibold text-white">
            News Events for Today
          </h2>
        </div>
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    )
  }

  // 🔴 Error State
  if (isError || !data?.data) {
    return <div className="text-center text-red-500">Failed to load news events.</div>
  }

  return (
    <div className="w-full bg-[#171824] rounded-2xl p-4 sm:p-6 3xl:p-8 4xl:p-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 3xl:mb-8 4xl:mb-10">
        <h2 className="text-[18px] xl:text-[20px] font-semibold text-white">
          News Events for Today
        </h2>
        {newsEvents.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-xs sm:text-sm 3xl:text-base 4xl:text-lg"
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl">
        {/* Table Header */}
        <div
          className="
          bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#a855f7] 
          grid grid-cols-[1fr_3fr_1fr_1fr] gap-2 sm:gap-4 3xl:gap-6 4xl:gap-8 
          px-3 sm:px-6 3xl:px-8 4xl:px-10 
          py-2 sm:py-4 3xl:py-6 4xl:py-8
        "
        >
          <div className="text-white font-semibold text-xs sm:text-sm xl:text-[16px]">Time</div>
          <div className="text-white font-semibold text-xs sm:text-sm xl:text-[16px]">News</div>
          <div className="text-white lg:mr-4 font-semibold text-xs sm:text-sm xl:text-[16px] text-center">Trend</div>
          <div className="text-white font-semibold text-xs sm:text-sm xl:text-[16px]">Pair</div>
        </div>

        {/* Table Body */}
        <div>
          {visibleEvents.map((event: any) => {
            const isExpanded = expandedRows.has(event.id)
            const showSeeMore = shouldShowSeeMore(event.news)

            return (
              <div
                key={event.id}
                className={`
                  grid grid-cols-[1fr_3fr_1fr_1fr] gap-2 sm:gap-4 3xl:gap-6 4xl:gap-8 
                  px-3 sm:px-6 3xl:px-8 4xl:px-10 
                  py-3 sm:py-4 3xl:py-6 4xl:py-8
                  ${isExpanded ? "bg-slate-800/30" : ""}
                  transition-all duration-300 ease-in-out
                `}
              >
                <div className="text-white text-xs sm:text-sm xl:text-[16px] flex items-center">
                  {event.time}
                </div>

                <div className="text-white text-xs sm:text-sm xl:text-[16px]">
                  <div className={`${isExpanded ? "" : "line-clamp-2"}`}>
                    {isExpanded ? event.news : truncateText(event.news, 60)}
                  </div>
                  {showSeeMore && (
                    <button
                      onClick={() => toggleRowExpansion(event.id)}
                      className="text-blue-400 hover:text-blue-300 mt-1 text-xs font-medium transition-colors"
                    >
                      {isExpanded ? "See Less" : "See More"}
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-center">{renderTrendIcon(event.trend)}</div>

                <div className="text-white text-xs sm:text-sm xl:text-[16px] flex items-center">
                  {event.pair}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
