interface TradingBotCardProps {
  name: string
  status: "trading" | "paused"
}

export function TradingBotCard({ name, status }: TradingBotCardProps) {
  const isTrading = status === "trading"
  const statusText = isTrading ? "Trading" : "Paused"

  // Gradients for border
  const circleGradient = isTrading
    ? "bg-gradient-to-r from-[#2AC670] to-[#007E39]" // green
    : "bg-gradient-to-r from-[#E51943] to-[#AD0000]" // red

  return (
    <div
      className="rounded-2xl border border-[#1e293b] 
      bg-gradient-to-r from-[rgba(137,168,176,0.15)] to-[rgba(255,255,255,0)] 
      [backdrop-filter:blur(20px)] p-6 sm:p-8 3xl:p-10 4xl:p-12"
    >
      <h2
  className="
    mb-6 sm:mb-8 text-center 
    font-semibold tracking-wide text-white whitespace-nowrap
    text-[clamp(10px,2.5vw,20px)]
  "
>
  {name}
</h2>

      <div className="flex justify-center">
        <div className="relative flex aspect-square w-40 sm:w-48 xl:w-52 3xl:w-64 4xl:w-72 items-center justify-center">
          
          {/* Gradient Circle Border */}
          <div
            className={`
              absolute inset-0 rounded-full p-[13px] lg:p-[20px] 3xl:p-[24px] 4xl:p-[28px]
              ${circleGradient}
            `}
          >
            <div className="w-full h-full rounded-full bg-[#0a0a0f]" />
          </div>

          {/* Inner dark circle overlay */}
          <div className="absolute inset-[12px] 3xl:inset-[16px] 4xl:inset-[20px] rounded-full bg-gradient-to-r from-[rgba(137,168,176,0.15)] to-[rgba(255,255,255,0)]" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <div className="text-xl sm:text-2xl xl:text-[28px] font-semibold tracking-wide text-white">
              HALO
            </div>
            <div className="mt-1 text-sm sm:text-base xl:text-lg text-gray-300">
              {statusText}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
