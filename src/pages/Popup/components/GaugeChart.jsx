// src/GaugeChart.js
import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip } from 'chart.js';
import './GaugeChart.css';

Chart.register(ArcElement, Tooltip);

const GaugeChart = ({ latency }) => {
  const data = {
    datasets: [
      {
        data: [latency, 100 - latency],
        backgroundColor: ['#4caf50', '#e0e0e0'],
        borderWidth: 0,
        cutout: '85%',  // Thinner gauge
      },
    ],
  };

  const options = {
    rotation: -90,
    circumference: 180,
    plugins: {
      tooltip: { enabled: false },
    },
  };

  return (
    <div className="gauge-chart-container">
      <div className="gauge-chart">
        <Doughnut data={data} options={options} />
      </div>
      <div className="latency-label">
        {latency} ms
      </div>
    </div>
  );
};

export default GaugeChart;
