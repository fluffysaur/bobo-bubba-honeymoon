import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export interface BudgetChartCategory {
  label: string;
  note?: string;
  val: number;
  color: string;
}

interface BudgetChartProps {
  categories: BudgetChartCategory[];
}

export function BudgetChart({ categories }: BudgetChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'doughnut'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: categories.map(c => c.label),
        datasets: [
          {
            data: categories.map(c => c.val),
            backgroundColor: categories.map(c => c.color),
            borderWidth: 2,
            borderColor: '#ffffff',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, font: { size: 11 } },
          },
        },
      },
    });
    chartRef.current = chart;

    return () => {
      chart.destroy();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.data.labels = categories.map(c => c.label);
    chart.data.datasets[0].data = categories.map(c => c.val);
    chart.data.datasets[0].backgroundColor = categories.map(c => c.color);
    chart.update();
  }, [categories]);

  return (
    <div className="relative h-64 sm:h-72">
      <canvas ref={canvasRef} />
    </div>
  );
}
