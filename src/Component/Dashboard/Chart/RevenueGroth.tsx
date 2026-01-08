"use client";

import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import {
  useGetReveneuQuery,
  useReveneuTimeQuery,
} from "@/Slices/ApiSlices/ApiSlices";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

type PeriodKey = "3" | "6" | "9" | "12"; 

export default function RevenueGroth() {
  const [period, setPeriod] = useState<PeriodKey>("6");

  const {
    data: revenueData,
    isLoading,
    error,
  } = useReveneuTimeQuery( period );
  console.log(revenueData , period);
  // Safely extract current period data
  const currentPeriod = revenueData?.[period];

  const labels = currentPeriod?.labels ?? [];
  const values = currentPeriod?.values ?? [];

  const data = {
    labels,
    datasets: [
      {
        label: "Revenue",
        data: values,
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.1)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: (ctx: any) => {
          const index = ctx.dataIndex;
          const lastIndex = values.length - 1;
          return index === lastIndex ? "#ef4444" : "#3b82f6"; // red dot at last point
        },
        pointBorderColor: "rgba(54, 162, 235, 1)",
        pointRadius: 6,
        pointHoverRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: "index" as const,
        intersect: false,
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            return `Revenue: $${value.toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0,0,0,0.05)" },
        ticks: {
          callback: (value: any) => `$${value}`,
        },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  if (isLoading)
    return <div className="p-6 text-center">Loading revenue data...</div>;
  if (error)
    return <div className="p-6 text-red-600">Error loading revenue data</div>;

  return (
    <div className="mx-auto w-full rounded-lg bg-white p-6 shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-800">Revenue Growth</h2>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as PeriodKey)}
          className="rounded border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="3m">Last 3 Months</option>
          <option value="6m">Last 6 Months</option>
          <option value="9m">Last 9 Months</option>
          <option value="12m">Last 12 Months</option>
        </select>
      </div>

      <div className="h-96">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
