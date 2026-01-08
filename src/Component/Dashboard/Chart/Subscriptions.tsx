'use client';

import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { PackagePercentage } from '@/interfaces/interface'; // adjust path if needed

ChartJS.register(ArcElement, Tooltip, Legend);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context: any) => {
          const label = context.label || '';
          const value = context.parsed || 0;
          return `${label}: ${value}%`;
        },
      },
    },
  },
};

interface Props {
  info: PackagePercentage[]; // { package_name: string; percentage: number }[]
}

export default function Subscriptions({ info }: Props) {
  // Sort by percentage descending (optional, looks better)
  const sortedData = [...info].sort((a, b) => b.percentage - a.percentage);

  // Extract dynamic labels and percentages
  const labels = sortedData.map((item) => item.package_name);
  const percentages = sortedData.map((item) => item.percentage);

  // Define beautiful colors (you can expand this list)
  const colors = [
    '#8B4513', // Chocolate
    '#FF1493', // Rose
    '#1E40AF', // Diamond
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#8B5CF6', // Violet
    '#EC4899', // Pink
    '#14B8A6', // Teal
  ];

  // Assign color based on index
  const backgroundColors = sortedData.map((_, index) => colors[index % colors.length]);

  const chartData = {
    labels,
    datasets: [
      {
        data: percentages,
        backgroundColor: backgroundColors,
        borderWidth: 0,
        cutout: '70%',
        hoverOffset: 10,
      },
    ],
  };

  return (
    <div className="w-full rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-6 text-center text-xl font-semibold text-gray-800">
        Most subscriptions use
      </h2>

      <div className="flex flex-col items-center gap-8">
        {/* Chart */}
        <div className="h-64 w-64">
          <Doughnut data={chartData} options={options} />
        </div>

        {/* Dynamic Legend */}
        <ul className="w-full max-w-xs space-y-3">
          {sortedData.map((item, index) => (
            <li key={item.package_name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: backgroundColors[index] }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {item.package_name}
                </span>
              </div>
              <span className="text-sm font-bold text-gray-900">
                {item.percentage}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}