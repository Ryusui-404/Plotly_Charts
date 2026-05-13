import React from 'react';

interface SidebarProps {
  activeChart: string;
  onSelectChart: (id: string) => void;
  charts: { id: string; label: string; icon: string }[];
}

const Sidebar: React.FC<SidebarProps> = ({ activeChart, onSelectChart, charts }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>
          <span style={{ color: 'var(--accent-color)' }}>●</span>
          Climate Viz
        </h1>
      </div>
      <nav>
        <ul className="nav-list">
          {charts.map((chart) => (
            <li key={chart.id} className="nav-item">
              <button
                className={`nav-button ${activeChart === chart.id ? 'active' : ''}`}
                onClick={() => onSelectChart(chart.id)}
              >
                <span>{chart.icon}</span>
                {chart.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
