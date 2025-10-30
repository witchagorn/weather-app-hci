import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const weatherData = {
  uvChart: [
    { time: '6 AM', uv: 0 },
    { time: '8 AM', uv: 3 },
    { time: '10 AM', uv: 6 },
    { time: '12 PM', uv: 8 },
    { time: '2 PM', uv: 8 },
    { time: '4 PM', uv: 5 },
    { time: '6 PM', uv: 2 },
    { time: '8 PM', uv: 0 }
  ],
};

const UvChartCanvas = () => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      
      const labels = weatherData.uvChart.map(item => item.time);
      const dataPoints = weatherData.uvChart.map(item => item.uv);

      const data = {
        labels: labels,
        datasets: [{
          label: 'UV Index',
          data: dataPoints,
          fill: true,
          backgroundColor: 'rgba(255, 255, 255, 0.3)',
          borderColor: '#FFFFFF',
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 8,
          pointHoverBackgroundColor: '#FFFFFF',
        }]
      };

      const config = {
        type: 'line',
        data: data,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { 
              enabled: true,
              callbacks: {
                label: (context) => ` UV: ${context.parsed.y}`
              }
            }
          },
          scales: {
            x: {
              display: true,
              ticks: {
                color: 'rgba(255, 255, 255, 0.8)',
                font: { weight: 'bold' },
                callback: function(value) {
                  const label = this.getLabelForValue(value);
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
              display: true,
              beginAtZero: true,
              ticks: {
                color: 'rgba(255, 255, 255, 0.8)',
                stepSize: 2,
                padding: 10,
                font: { weight: 'bold' }
              },
              grid: {
                color: 'rgba(255, 255, 255, 0.2)',
                drawBorder: false,
                borderDash: [5, 5]
              }
            }
          }
        }
      };

      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
      chartInstanceRef.current = new Chart(ctx, config);
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, []);

  return <canvas ref={chartRef}></canvas>;
};

export default UvChartCanvas;