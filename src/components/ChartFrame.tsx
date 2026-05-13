import React, { useState, useEffect } from 'react';

interface ChartFrameProps {
  chartUrl: string;
}

const ChartFrame: React.FC<ChartFrameProps> = ({ chartUrl }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
  }, [chartUrl]);

  return (
    <div className="chart-wrapper">
      {isLoading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>Loading visualization...</p>
        </div>
      )}
      <iframe
        src={chartUrl}
        className="chart-iframe"
        title="Plotly Chart"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
};

export default ChartFrame;
