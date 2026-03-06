"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type MonthSales = { month: string; sales: number };

type Props = {
  monthlySales: MonthSales[];
};

export default function Chart({ monthlySales }: Props) {
  return (
    <div className="relative w-full h-96">
      <LineChart
        style={{
          width: "100%",
          height: "100%",
          aspectRatio: 1.618,
        }}
        responsive
        data={monthlySales}
        onContextMenu={(_, e) => e.preventDefault()}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis width="auto" />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="sales" stroke="#8884d8" fill="#8884d8" />
      </LineChart>
    </div>
  );
}
