import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Mock Data
const weatherData = {
  tempChart: [
    { time: '6 AM', temp: 24 },
    { time: '8 AM', temp: 26 },
    { time: '10 AM', temp: 29 },
    { time: '12 PM', temp: 32 },
    { time: '2 PM', temp: 33 },
    { time: '4 PM', temp: 31 },
    { time: '6 PM', temp: 28 },
    { time: '8 PM', temp: 27 }
  ],
};

const LineChartCanvas = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');

      // --- 1. เตรียมข้อมูล ---
      const labels = weatherData.tempChart.map(item => item.time);
      const dataPoints = weatherData.tempChart.map(item => item.temp);

      // --- 2. ตั้งค่า Config ---
      // (Config นี้ใช้สีสว่าง (rgba 255,255,255) ซึ่งจะเข้ากับ Card 'bg-white/2' ของคุณ)

    // --- Types ---
    interface LineDataPoint {
      time: string;
      temp: number;
    }

    interface LineDataSet {
      label: string;
      data: number[];
      fill: boolean;
      backgroundColor: string;
      borderColor: string;
      borderWidth: number;
      tension: number;
      pointRadius: number;
      pointHoverRadius: number;
      pointHoverBackgroundColor: string;
    }

    interface LineChartData {
      labels: string[];
      datasets: LineDataSet[];
    }

    interface TickFont {
      weight: string | number;
    }

    interface XTicks {
      color: string;
      font: TickFont;
      callback: (value: number) => string | null;
      maxRotation: number;
    }

    interface XGrid {
      display: boolean;
      drawBorder: boolean;
    }

    interface YTicks {
      stepSize: number;
      color: string;
      padding: number;
      font: TickFont;
    }

    interface YGrid {
      color: string;
      drawBorder: boolean;
      borderDash: number[];
    }

    interface Scales {
      x: {
        ticks: XTicks;
        grid: XGrid;
      };
      y: {
        min: number;
        max: number;
        ticks: YTicks;
        grid: YGrid;
      };
    }

    interface TooltipCallbacks {
      label: (context: { parsed: { y: number } }) => string;
    }

    interface TooltipPlugin {
      enabled: boolean;
      backgroundColor: string;
      callbacks: TooltipCallbacks;
    }

    interface Plugins {
      legend: { display: boolean };
      tooltip: TooltipPlugin;
    }

    interface LineChartOptions {
      responsive: boolean;
      maintainAspectRatio: boolean;
      plugins: Plugins;
      scales: Scales;
    }

    interface LineChartConfig {
      type: 'line';
      data: LineChartData;
      options: LineChartOptions;
    }

    // Assign explicit types to data & config
    const data: LineChartData = {
      labels: labels,
      datasets: [{
        label: 'Temperature',
        data: dataPoints,
        fill: true,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderColor: 'rgba(255, 255, 255, 0.8)',
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 8,
        pointHoverBackgroundColor: '#FFFFFF',
      }]
    };

    const config: LineChartConfig = {
      type: 'line',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          callbacks: {
            label: (context) => ` ${context.parsed.y}°`
          }
        }
        },
        scales: {
        x: {
          ticks: {
            color: 'rgba(255, 255, 255, 0.8)', // สีตัวอักษรแกน X
            font: { weight: 'bold' },
            callback: function(value: number) {
            // 'this' is provided by Chart.js at runtime — keep usage as-is
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const label = (this as any).getLabelForValue(value);
            return ['8 AM', '12 PM', '4 PM', '8 PM'].includes(label) ? label : null;
            },
            maxRotation: 0,
          },
          grid: {
            display: false,
            drawBorder: false
          }
        },
        y: {
          min: 0,
          max: 36,
          ticks: {
            stepSize: 9,
            color: 'rgba(255, 255, 255, 0.8)', // สีตัวอักษรแกน Y
            padding: 10,
            font: { weight: 'bold' }
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.2)', // สีเส้นตารางแนวนอน
            drawBorder: false,
            borderDash: [5, 5]
          }
        }
        }
      }
    };

      // --- 3. สร้าง/ทำลาย กราฟ ---
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
      chartInstanceRef.current = new Chart(ctx, config);
    }

    // --- 4. Cleanup ---
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, []); // รัน Effect นี้แค่ครั้งเดียว

  // Render แค่ <canvas>
  return <canvas ref={chartRef}></canvas>;
};

export default LineChartCanvas;