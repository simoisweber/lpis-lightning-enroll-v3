import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip } from 'chart.js';
import './GaugeChart.css';

Chart.register(ArcElement, Tooltip);

const GaugeChart = ({ latency }) => {
  // Check if latency is null or undefined, handle idle state
  const isIdle = latency === null || latency === undefined;

  // Define data for the gauge chart
  const data = {
    datasets: [
      {
        data: isIdle ? [1, 0] : [latency, 100 - latency], // Neutral state or actual latency
        backgroundColor: isIdle ? ['#e0e0e0', '#e0e0e0'] : ['#4caf50', '#e0e0e0'], // Gray for idle, green/gray for active
        borderWidth: 0,
        cutout: '85%',  // Thinner gauge
      },
    ],
  };

  // Define options for the gauge chart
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
        {isIdle ? '-' : `${latency} ms`}  {/* Display "Idle" if latency is null */}
      </div>
    </div>
  );
};

export default GaugeChart;
