"use client"

import { useState } from "react"

interface OpenOrder {
  Symbol: string
  Type: string
  Lot: number
  "Entry Price": number
  "Current Price": number
  PNL: number
  "Open Time": string
}

interface AccountData {
  Account: {
    "Open Orders": OpenOrder[]
  }
}

interface ActiveTradesProps {
  singleAccount?: AccountData
}

export default function ActiveTrades({ singleAccount }: ActiveTradesProps) {
  const [showAll, setShowAll] = useState(false)

   const trades =
    singleAccount?.Account["Open Orders"]
      ?.map((order, index) => ({
        id: index + 1,
        openDate: order["Open Time"],
        symbol: order.Symbol,
        type: order.Type,
        lots: order.Lot.toFixed(2),
        entryPrice: order["Entry Price"].toFixed(2),
        currentPrice: order["Current Price"].toFixed(2),
        pnl: order.PNL,
        isPositive: order.PNL >= 0,
      }))
      // Sort by open date (latest first)
      .sort((a, b) => new Date(b.openDate).getTime() - new Date(a.openDate).getTime()) || []


  const visibleTrades = showAll ? trades : trades.slice(0, 6)

  return (
    <div className="w-full bg-[#1d1d29] rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[18px] xl:text-[20px] font-semibold text-white">
          Active Trades
        </h2>
        {trades.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            {showAll ? "Show Less" : "View All"}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`${showAll ? "rotate-90" : ""} transition-transform`}
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Show No Data message */}
      {trades.length === 0 ? (
        <div className="flex items-center justify-center text-white text-lg py-10">
          No Active Trade there
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-xl">
            <div className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#a855f7] grid grid-cols-7 gap-4 px-6 py-4 rounded-t-xl">
              <div className="text-white font-semibold ">Open Date/Time</div>
              <div className="text-white font-semibold">Symbol</div>
              <div className="text-white font-semibold">Type</div>
              <div className="text-white font-semibold">Lots</div>
              <div className="text-white font-semibold">Entry Price</div>
              <div className="text-white font-semibold">Current Price</div>
              <div className="text-white font-semibold">PNL</div>
            </div>

            {visibleTrades.map((trade, index) => (
              <div
                key={trade.id}
                className={`grid grid-cols-7 gap-4 px-6 py-4 ${
                  index !== visibleTrades.length - 1
                    ? "border-b border-slate-700/50"
                    : ""
                }`}
              >
               <div className="text-white">
  <span>
    {trade.openDate.split(" ").map((part, index, array) => (
      <span key={index}>
        {part}
        {index < array.length - 1 && <br />}
      </span>
    ))}
  </span>
</div>

                <div className="text-white">{trade.symbol}</div>
                <div className="text-white">{trade.type}</div>
                <div className="text-white">{trade.lots}</div>
                <div className="text-white">{trade.entryPrice}</div>
                <div className="text-white">{trade.currentPrice}</div>
                <div
                  className={`${
                    trade.isPositive ? "text-green-500" : "text-red-500 "
                  } `}
                >
                  {trade.isPositive
                    ? `+${trade.pnl.toFixed(2)}`
                    : trade.pnl.toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Cards */}
          <div className="flex flex-col gap-4 md:hidden">
            {visibleTrades.map((trade) => (
              <div
                key={trade.id}
                className="bg-[#1f2030] border border-slate-700/50 rounded-xl p-4 flex flex-col space-y-2"
              >
                <div className="flex justify-between text-white font-semibold text-sm">
                  <span>Open Date/Time</span>
                  <span>{trade.openDate}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Symbol</span>
                  <span>{trade.symbol}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Type</span>
                  <span>{trade.type}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Lots</span>
                  <span>{trade.lots}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Entry Price</span>
                  <span>{trade.entryPrice}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Current Price</span>
                  <span>{trade.currentPrice}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>PNL</span>
                  <span
                    className={`${
                      trade.isPositive ? "text-green-500" : "text-red-500"
                    } font-semibold`}
                  >
                    {trade.isPositive
                      ? `+${trade.pnl.toFixed(2)}`
                      : trade.pnl.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
