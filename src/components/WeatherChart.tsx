"use client";

import React from "react";
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export interface ChartPoint {
  label: string;
  temp: number;
  pop: number;
}

interface TemperatureChartProps {
  data: ChartPoint[];
  color?: string;
}

export default function TemperatureChart({
  data,
  color = "#fbbf24",
}: TemperatureChartProps) {
  if (!data || data.length === 0) {
    return (
      <div
        style={{
          height: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: "#94a3b8" }}>
          Brak danych do wygenerowania wykresu.
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 0, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id={`colorTemp_${color}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor={color} stopOpacity={0.8} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.6} />
          <XAxis
            dataKey="label"
            stroke="#475569"
            tick={{ fill: "#475569", fontWeight: 600 }}
            tickMargin={10}
          />
          <YAxis
            yAxisId="left"
            stroke="#475569"
            tick={{ fill: "#475569", fontWeight: 600 }}
          />
          <Tooltip
            formatter={(value: unknown, name: unknown) => {
              if (name === "temp") return [`${String(value)}`, "Temperatura"];
              if (name === "pop")
                return [`${String(value)}%`, "Szansa na deszcz"];
              return [String(value), String(name)];
            }}
            contentStyle={{
              backgroundColor: "#1e293b",
              borderRadius: "8px",
              border: "none",
              color: "white",
            }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="pop"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r: 4, fill: "#3b82f6", strokeWidth: 0 }}
            activeDot={{ r: 6, stroke: "#fff", strokeWidth: 2 }}
          />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="temp"
            stroke={color}
            fillOpacity={1}
            fill={`url(#colorTemp_${color})`}
            strokeWidth={3}
            activeDot={{ r: 6, fill: color, stroke: "#fff", strokeWidth: 2 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
