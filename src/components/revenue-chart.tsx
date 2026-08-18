"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { useChartColors } from "@/hooks/use-chart-colors";

const data = [
  { month: "Jan", revenue: 4500 },
  { month: "Feb", revenue: 3800 },
  { month: "Mar", revenue: 5200 },
  { month: "Apr", revenue: 4800 },
  { month: "May", revenue: 6100 },
  { month: "Jun", revenue: 5400 },
  { month: "Jul", revenue: 7200 },
  { month: "Aug", revenue: 6800 },
  { month: "Sep", revenue: 7500 },
  { month: "Oct", revenue: 8100 },
  { month: "Nov", revenue: 7900 },
  { month: "Dec", revenue: 9200 },
];

export function RevenueChart() {
  const c = useChartColors();

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis
          dataKey="month"
          stroke={c.muted}
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke={c.muted}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip
          cursor={{ fill: c.mutedBg, radius: 4 }}
          contentStyle={{
            backgroundColor: c.cardBg,
            border: `1px solid ${c.border}`,
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelStyle={{ color: c.fg }}
          formatter={(value) => [`$${Number(value).toLocaleString()}`, "Revenue"]}
        />
        <Bar
          dataKey="revenue"
          fill={c.primary}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
