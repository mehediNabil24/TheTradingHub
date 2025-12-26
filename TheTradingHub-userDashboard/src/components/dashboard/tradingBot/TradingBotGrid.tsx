/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useGetAllStatusQuery } from "@/redux/service/halo/haloAPi"
import { TradingBotCard } from "./TradingBotCard"
import { Skeleton } from "antd"
import { useEffect, useRef } from "react"

export function TradingBotGrid() {
  const { data, isLoading, isError, refetch } = useGetAllStatusQuery({})

  // Auto-refresh every 5 seconds
  const refreshTimeout = useRef<NodeJS.Timeout | null>(null)

  const autoRefresh = async () => {
    try {
      await refetch()
    } catch (error) {
      console.error("Error refreshing TradingBotGrid:", error)
    } finally {
      refreshTimeout.current = setTimeout(autoRefresh, 5000)
    }
  }

  useEffect(() => {
    autoRefresh() // start auto-refresh on mount
    return () => {
      if (refreshTimeout.current) clearTimeout(refreshTimeout.current) // cleanup
    }
  }, [])

  if (isLoading) {
    return (
      <div className="max-w-8xl">
        <div className="grid gap-6 grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-4 border rounded-xl bg-white shadow-sm">
              <Skeleton active paragraph={{ rows: 2 }} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (isError || !data?.data) {
    return <div className="text-center text-red-500">Failed to load bot data.</div>
  }

  const bots = data.data.map((bot: any) => ({
    name: `${bot["bot name"]}`,
    status: bot.status.toLowerCase() === "allow" ? "trading" : "paused",
  }))

  return (
    <div className="max-w-8xl">
      <div className="grid gap-6 grid-cols-2">
        {bots.map((bot: any) => (
          <TradingBotCard key={bot.name} name={bot.name} status={bot.status} />
        ))}
      </div>
    </div>
  )
}
