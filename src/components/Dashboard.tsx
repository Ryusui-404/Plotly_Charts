import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChartFrame from './ChartFrame';

const charts = [
  { id: 'polar_bar', label: 'Polar Bar Char', icon: '📊', url: '/charts/polar_bar.html', description: 'Distribution of climate data in polar coordinates.' },
  { id: 'polar_line', label: 'Polar Line Chart', icon: '📈', url: '/charts/polar_line.html', description: 'Temporal trends visualized in a circular format.' },
  { id: 'polar_scatter', label: 'Polar Scatter Plot', icon: '✨', url: '/charts/polar_scatter.html', description: 'Correlation mapping across circular metrics.' },
];

const Dashboard: React.FC = () => {
  const [activeChartId, setActiveChartId] = useState(charts[0].id);

  const activeChart = charts.find((c) => c.id === activeChartId) || charts[0];

  return (
    <div className="dashboard-container">
      <Sidebar
        activeChart={activeChartId}
        onSelectChart={setActiveChartId}
        charts={charts}
      />
      <main className="main-content">
        <header className="chart-header">
          <div>
            <h2>{activeChart.label}</h2>
            <p>{activeChart.description}</p>
          </div>
        </header>
        <ChartFrame chartUrl={activeChart.url} />
      </main>
    </div>
  );
};

export default Dashboard;
