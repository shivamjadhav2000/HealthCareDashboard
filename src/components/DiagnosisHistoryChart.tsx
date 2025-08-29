import React, { useState, useMemo, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface DiagnosisHistoryItem {
  month: string;
  year: number;
  blood_pressure: {
    systolic: { value: number; levels: string };
    diastolic: { value: number; levels: string };
  };
  heart_rate: { value: number; levels: string };
  respiratory_rate: { value: number; levels: string };
  temperature: { value: number; levels: string };
}

interface Props {
  data: DiagnosisHistoryItem[];
  setSelectedDiagnosis: (diagnosis: DiagnosisHistoryItem) => void;
}

const DiagnosisHistoryChart: React.FC<Props> = ({
  data,
  setSelectedDiagnosis,
}) => {
  const [range, setRange] = useState<number | "all">(6);
  useEffect(() => {
    setSelectedDiagnosis(data[0]);
  }, [data]);
  const filteredData = useMemo(() => {
    if (range === "all") return data;
    return data.slice(0, range); 
  }, [range, data]);

  const labels = filteredData.map((d) => `${d.month} ${d.year}`);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: filteredData.map((d) => d.blood_pressure.systolic.value),
        borderColor: "#E66FD2",
        backgroundColor: "#E66FD2",
        pointStyle: "circle",
        pointRadius: 6,
        pointBackgroundColor: "#E66FD2",
        tension: 0.4,
      },
      {
        label: "Diastolic",
        data: filteredData.map((d) => d.blood_pressure.diastolic.value),
        borderColor: "#8C6FE6",
        backgroundColor: "#8C6FE6",
        pointStyle: "circle",
        pointRadius: 6,
        pointBackgroundColor: "#8C6FE6",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    onClick: (event: any, elements: any) => {
      if (elements.length > 0) {
        const dataIndex = elements[0].index;
        setSelectedDiagnosis(data[dataIndex]);
      }
    },
  };

  return (
    <div className="w-full min-h-[250px] p-2 rounded-2xl flex flex-col gap-1">
      {/* Dropdown */}
      <div className="flex justify-end items-center mb-1 pr-10">
        <select
          value={range}
          onChange={(e) =>
            setRange(e.target.value === "all" ? "all" : Number(e.target.value))
          }
          className="border rounded px-2 py-1"
        >
          <option value="all">All</option>
          <option value={6}>Last 6 months</option>
          <option value={3}>Last 3 months</option>
        </select>
      </div>

      {/* Chart wrapper */}
      <div className="flex-1 min-h-0 relative">
        <Line
          options={{ ...options, responsive: true, maintainAspectRatio: false }}
          data={chartData}
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>
    </div>
  );
};

export default DiagnosisHistoryChart;
