/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface CurveChartsProps {
  singleAccount?: any;
  dateFilter?: string; // 'today' | 'week' | 'month' | 'currentMonth' | '' (all)
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e293b] border border-blue-500/30 rounded-lg px-3 py-2 shadow-lg 3xl:px-4 3xl:py-3 4xl:px-5 4xl:py-4">
        <p className="text-white text-sm font-medium 3xl:text-base 4xl:text-lg">
          {label} = {payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export default function CurveCharts({ singleAccount, dateFilter = "" }: CurveChartsProps) {
  // =============== EQUITY CURVE FILTER ===================
  let equityDataRaw: Record<string, number> = {};

  if (dateFilter === "today") {
    equityDataRaw = singleAccount?.Account?.["Today History Data"]?.["Equity Curve"] || {};
  } else if (dateFilter === "week") {
    equityDataRaw = singleAccount?.Account?.["Last Week History Data"]?.["Equity Curve"] || {};
  } else if (dateFilter === "month") {
    equityDataRaw = singleAccount?.Account?.["Current Month History Data"]?.["Equity Curve"] || {};
  } else if (dateFilter === "last_month") {
    equityDataRaw = singleAccount?.Account?.["Last Month History Data"]?.["Equity Curve"] || {};
  } else {
    equityDataRaw = singleAccount?.Account?.["All History Data"]?.["Equity Curve"] || {};
  }

  const equityData = Object.entries(equityDataRaw).map(([date, value]) => ({
    date,
    equity: value,
  }));

  // =============== PROFIT CURVE FILTER (same logic) ===================
  let profitDataRaw: Record<string, number> = {};

  if (dateFilter === "today") {
    profitDataRaw = singleAccount?.Account?.["Today History Data"]?.["Profit Curve"] || {};
  } else if (dateFilter === "week") {
    profitDataRaw = singleAccount?.Account?.["Last Week History Data"]?.["Profit Curve"] || {};
  } else if (dateFilter === "month") {
    profitDataRaw = singleAccount?.Account?.["Current Month History Data"]?.["Profit Curve"] || {};
  } else if (dateFilter === "last_month") {
    profitDataRaw = singleAccount?.Account?.["Last Month History Data"]?.["Profit Curve"] || {};
  } else {
    profitDataRaw = singleAccount?.Account?.["All History Data"]?.["Profit Curve"] || {};
  }

  const profitData = Object.entries(profitDataRaw).map(([date, value]) => ({
    date,
    profit: value,
  }));

  // Custom dot renderer
  const renderDot = (props: any) => {
    const { cx, cy, value } = props;
    return (
      <circle
        cx={cx}
        cy={cy}
        r={2}
        fill={value < 0 ? "#f87171" : "#4a377e"}
        stroke="#fff"
        strokeWidth={1}
      />
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 3xl:gap-10 4xl:gap-12">
      {/* ========== Equity Curve Chart ========== */}
      <div className="bg-[#1d1d29] rounded-2xl p-6 border border-slate-700/50 3xl:p-8 4xl:p-10">
        <h2 className="text-white text-[18px] font-semibold mb-6 3xl:mb-8 4xl:mb-10">
          Equity Curve
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={equityData} margin={{ top: 10, right: 10, left: 40, bottom: 0 }}>
            <defs>
              <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              tick={{ fill: "white", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              angle={-45}
              textAnchor="end"
              height={60}
              className="3xl:[&>text]:text-[13px] 4xl:[&>text]:text-[15px]"
            />
            <YAxis
              stroke="#64748b"
              tick={{ fill: "white", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={60}
              domain={["dataMin", "dataMax"]}
              tickFormatter={(value) => value.toFixed(2)}
              className="3xl:[&>text]:text-[14px] 4xl:[&>text]:text-[16px]"
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="equity"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="url(#colorEquity)"
              dot={renderDot}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ========== Profit Curve Chart ========== */}
      <div className="bg-[#1d1d29] rounded-2xl p-6 border border-slate-700/50 3xl:p-8 4xl:p-10">
        <h2 className="text-white text-[18px] font-semibold mb-6 3xl:mb-8 4xl:mb-10">
          Profit Curve
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={profitData} margin={{ top: 10, right: 10, left: 40, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#a855f7" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              tick={{ fill: "white", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              angle={-45}
              textAnchor="end"
              height={60}
              className="3xl:[&>text]:text-[13px] 4xl:[&>text]:text-[15px]"
            />
            <YAxis
              stroke="#64748b"
              tick={{ fill: "white", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={60}
              domain={["dataMin", "dataMax"]}
              tickFormatter={(value) => value.toFixed(2)}
              className="3xl:[&>text]:text-[14px] 4xl:[&>text]:text-[16px]"
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#colorProfit)"
              dot={renderDot}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
