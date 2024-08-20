import React from 'react';
import GaugeChart from './GaugeChart';
import './Stats.css';

const Stats = ({ latency }) => {
    return (
        <div className="stats-container">
            <div className="stats-info">
                <p>
                    <span className="bold">Latenz(ms):</span> {latency}
                </p>
                <p>
                    <span className="bold">Erfolgschance(%):</span> -
                </p>
            </div>
            <div className="stats-chart">
                <GaugeChart latency={latency} />
            </div>
        </div>
    );
};

export default Stats;
