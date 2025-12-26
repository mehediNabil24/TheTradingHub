"use client"

import { ChevronDown } from "lucide-react"

interface FilterBarProps {
  accountOptions?: Record<string, number>[] 
  selectedAccountId: number | null | string
  setSelectedAccountId: (value: number) => void
  dateFilter: string
  setDateFilter: (value: string) => void
}

export default function FilterBar({
  accountOptions = [],
  selectedAccountId,
  setSelectedAccountId,
  dateFilter,
  setDateFilter,
}: FilterBarProps) {
  // Map backend-style options safely 
  const mappedAccounts =
    accountOptions?.map((acc) => {
      const name = Object.keys(acc)[0]
      const id = Object.values(acc)[0]
      return { name, id }
    }) ?? []


  console.log("mappedAccounts", dateFilter)

  // Map frontend label → backend dateFilter
  const handlePeriodChange = (period: string) => {
    switch (period) {
      case "All":
        setDateFilter("") // empty string = no filter
        break
      case "Today":
        setDateFilter("today")
        break
      case "Current Week":
        setDateFilter("week")
        break
      case "Current Month":
        setDateFilter("month")
        break
      case "Last Month":
        setDateFilter("last_month") // new filter
        break
      default:
        setDateFilter("") // fallback = All
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-6 bg-transparent">
      {/* Account Dropdown */}
      <div className="flex items-center gap-1">
        <span className="text-white text-[10px] md:text-[16px] font-medium">
          Account ID:
        </span>
        <div className="relative">
          <select
            value={selectedAccountId ?? ""}
            onChange={(e) => setSelectedAccountId(Number(e.target.value))}
            className="appearance-none pl-4 pr-8 md:pr-14 py-2 sm:py-3 rounded-xl bg-[#161627] text-white text-[9px] md:text-[16px] focus:outline-none border border-[#2d2f42] shadow-md"
          >
            {mappedAccounts.length > 0 ? (
              mappedAccounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                   {acc.name && acc.name !== "Not Available NickName" ? acc.name : acc.id}
                </option>
              ))
            ) : (
              <option disabled>Loading...</option>
            )}
          </select>

          {/* Dropdown Arrow */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center px-2">
            <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-md bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
              <ChevronDown size={14} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Period Filter */}
      <div className="flex items-center gap-2">
        <span className="text-white text-[10px] md:text-[16px] font-medium">
          Period:
        </span>
        <div className="relative">
          <select
         value={
  dateFilter === ""
    ? "All"
    : dateFilter === "today"
    ? "Today"
    : dateFilter === "week"
    ? "Current Week"
    : dateFilter === "month"
    ? "Current Month"
    : dateFilter === "last_month"
    ? "Last Month"
    : "All"
}

            onChange={(e) => handlePeriodChange(e.target.value)}
            className="appearance-none pl-4 pr-8 md:pr-14 py-2 sm:py-3 rounded-xl bg-[#161627] text-white text-[10px] md:text-[16px] focus:outline-none border border-[#2d2f42] shadow-md"
          >
            <option>All</option>
            <option>Today</option>
            <option>Current Week</option>
            <option>Current Month</option>
            <option>Last Month</option> 
          </select>

          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center px-2">
            <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-md bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
              <ChevronDown size={14} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
