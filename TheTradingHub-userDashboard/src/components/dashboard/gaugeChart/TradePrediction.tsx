/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useRef } from "react"
import { GaugeChart } from "./GauageChart"
import { useGetTradePredictionQuery } from "@/redux/service/halo/haloAPi" // ✅ adjust path if needed
import { Skeleton } from "antd"

export function TradePrediction() {
  const { data, isLoading, isError, refetch } = useGetTradePredictionQuery({})

  // Auto-refresh setup
  const refreshTimeout = useRef<NodeJS.Timeout | null>(null)
  const autoRefresh = async () => {
    try {
      await refetch()
    } catch (error) {
      console.error("Error refreshing TradePrediction:", error)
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

  // 🟢 Loading state with skeleton
  if (isLoading) {
    return (
      <div className="w-full max-w-8xl mx-auto">
        <h1 className="text-white text-[18px] xl:text-[20px]  font-semibold mb-8 3xl:mb-10 4xl:mb-12">
          Trade Prediction
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 3xl:gap-8 4xl:gap-10">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-between rounded-[20px] border-[0.5px] border-[rgba(137,168,176,0.36)] 
                bg-gradient-to-r from-[rgba(137,168,176,0.15)] to-[rgba(255,255,255,0)] 
                backdrop-blur-[60px] p-4 3xl:p-6 4xl:p-12"
            >
              <Skeleton active paragraph={{ rows: 4 }} className="w-full" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 🔴 Error state
  if (isError || !data?.data) {
    return (
      <div className="text-center text-red-500">
        Failed to load trade predictions.
      </div>
    )
  }

  // 🧩 Transform API data to match UI format
  const predictions = data.data.map((item: any) => ({
    pair: item.symbol,
    value: Number(item.buy_prob), // using buy probability for gauge
    sales: Number(item.sell_prob),
    time: item.predict_time,
  }))

  return (
    <div className="w-full  max-w-8xl mx-auto">
      <h1 className="text-white text-[18px] xl:text-[20px]  font-semibold mb-8 3xl:mb-10 4xl:mb-12">
        Trade Prediction
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 3xl:gap-8 4xl:gap-10">
        {predictions.map((prediction: any) => (
          <div
            key={prediction.pair}
            className="relative flex flex-col items-center justify-between 
              rounded-[20px] border-[0.5px] border-[rgba(137,168,176,0.36)] 
              bg-gradient-to-r from-[rgba(137,168,176,0.15)] to-[rgba(255,255,255,0)] 
              backdrop-blur-[60px] p-4 3xl:p-6 4xl:p-12"
          >
            <h2 className="absolute top-17 xs:top-12 sm:top-12 text-white text-[18px] xl:text-[20px]  font-semibold text-center">
              {prediction.pair}
            </h2>

            <div className="w-full flex justify-center">
              <GaugeChart value={Number(prediction.value)} sell={Number(prediction.sales)} />
            </div>

            <p className="absolute bottom-2 text-white text-center text-sm xl:text-base ">
              Last Prediction Time: {prediction.time}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
