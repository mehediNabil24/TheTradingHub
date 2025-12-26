"use client"

import { useEffect, useState } from "react"
import { Skeleton } from "antd"
import {
  useGetAllUserIdQuery,
  useGetSingleAccountQuery,
} from "@/redux/service/performance/performanceApi"
import FilterBar from "./Filter"
import TradingDashboard from "../overviewCard/OverviewCard"
import StatCards from "../statCard/StatCard"
import DailyProfitGrid from "../dailyProfitGrid/DailyProfitGrid"
import TradeHistory from "../tradeHistory/TradeHistory"
import HeaderBar from "../headbar/Headbar"
import ActiveTrades from "../activeTrades/ActiveTrades"
import CurveCharts from "../chart/Chart"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"

export default function PerformancePage() {
  const [open, setOpen] = useState(false)
  const userId = useSelector((state: RootState) => state.auth?.user?.userUniqueId)

  // Fetch all user accounts
  const { data: allAccounts, isLoading: allLoading, refetch: refetchAllAccounts } = useGetAllUserIdQuery(userId)
  console.log("All Accounts:", allAccounts)

  const [selectedAccountId, setSelectedAccountId] = useState<number | null>(null)
  const [dateFilter, setDateFilter] = useState("today")

  // Set first account automatically
  useEffect(() => {
    if (allAccounts?.length && !selectedAccountId) {
      const firstAccObj = allAccounts[0]
      const firstAccId = Object.values(firstAccObj)[0] as number
      setSelectedAccountId(firstAccId)
    }
  }, [allAccounts, selectedAccountId])

  // Fetch single account details
  const { data: singleAccount, isLoading: singleLoading, refetch: refetchSingleAccount } = useGetSingleAccountQuery(
    {
      id: userId,
      accountNumber: selectedAccountId || 0,
      date: dateFilter,
    },
    { skip: !selectedAccountId }
  )

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchAllAccounts()
      if (selectedAccountId) refetchSingleAccount()
    }, 5000)

    return () => clearInterval(interval) // cleanup
  }, [selectedAccountId])

  // Handle loading
  if (allLoading || singleLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Skeleton active paragraph={{ rows: 8 }} className="w-3/4" />
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <HeaderBar open={open} setOpen={setOpen} singleAccount={singleAccount} />

      {/* Filter Bar */}
      <FilterBar
        accountOptions={allAccounts || []}
        selectedAccountId={selectedAccountId}
        setSelectedAccountId={setSelectedAccountId}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
      />

      {/* Other sections */}
      <div className="space-y-10 mt-6">
        <TradingDashboard singleAccount={singleAccount} dateFilter={dateFilter} />
        <StatCards singleAccount={singleAccount} dateFilter={dateFilter} />
        <DailyProfitGrid singleAccount={singleAccount} />
        <CurveCharts singleAccount={singleAccount} dateFilter={dateFilter} />
        <ActiveTrades singleAccount={singleAccount} />
        <TradeHistory
          singleAccount={singleAccount}
          dateFilter={dateFilter as "today" | "week" | "month" | "last_month" | "" | null}
        />
      </div>
    </div>
  )
}
