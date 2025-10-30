import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Mock Data (ใช้ pm25Chart)
const weatherData = {
  pm25Chart: [
    { time: '6 AM', pm25: 35 },
    { time: '8 AM', pm25: 42 },
    { time: '10 AM', pm25: 38 },
    { time: '12 PM', pm25: 45 },
    { time: '2 PM', pm25: 52 },
    { time: '4 PM', pm25: 48 },
    { time: '6 PM', pm25: 44 },
    { time: '8 PM', pm25: 40 }
  ],
};

const Pm25ChartCanvas = () => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');

      // --- 1. เตรียมข้อมูล ---
      const labels = weatherData.pm25Chart.map(item => item.time);
      const dataPoints = weatherData.pm25Chart.map(item => item.pm25);

      // --- 2. ตั้งค่า Config ---
      const data = {
        labels: labels,
        datasets: [{
          label: 'PM2.5',
          data: dataPoints,
          // --- Styling (สีเขียวเหมือนตัวอย่าง) ---
          backgroundColor: 'rgba(255, 255, 255, 0.8)', // สีเขียว #4ade80
          borderColor: 'rgba(74, 222, 128, 1)',
          borderRadius: 6, // ทำให้ขอบบนของแท่งมน
          borderSkipped: false, // เพื่อให้ borderRadius มีผลทุกมุม
          maxBarThickness: 40, // กำหนดความกว้างสูงสุดของแท่ง
        }]
      };

      const config = {
        type: 'bar', // <<< เปลี่ยนเป็น 'bar'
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
                label: (context) => ` PM2.5: ${context.parsed.y}`
              }
            }
          },
          scales: {
            x: {
              ticks: {
                color: 'rgba(255, 255, 255, 0.8)', // สีตัวอักษรแกน X
                font: { weight: 'bold' },
                // กรองให้แสดงเฉพาะ 8 AM, 12 PM, 4 PM, 8 PM
                callback: function(value) {
                  const label = this.getLabelForValue(value);
                  return ['8 AM', '12 PM', '4 PM', '8 PM'].includes(label) ? label : null;
                },
                maxRotation: 0,
              },
              grid: {
                display: false, // ซ่อนตารางแกน X
                drawBorder: false
              }
            },
            y: {
              min: 0,   // <<< ค่าต่ำสุด 0
              max: 60,  // <<< ค่าสูงสุด 60
              ticks: {
                stepSize: 15, // <<< แบ่งทีละ 15 (0, 15, 30, 45, 60)
                color: 'rgba(255, 255, 255, 0.8)', // สีตัวอักษรแกน Y
                padding: 10,
                font: { weight: 'bold' }
              },
              grid: {
                color: 'rgba(255, 255, 255, 0.2)', // สีเส้นตารางแนวนอน
                drawBorder: false,
                borderDash: [5, 5] // <<< เส้นประ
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
  }, []);

  return <canvas ref={chartRef}></canvas>;
};

export default Pm25ChartCanvas;