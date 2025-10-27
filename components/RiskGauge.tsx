import React from 'react';

interface RiskGaugeProps {
  score: number;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ score }) => {
  const getRiskDetails = (s: number) => {
    if (s <= 20) return { level: 'Very Low', color: '#10b981' }; 
    if (s <= 40) return { level: 'Low', color: '#2dd4bf' }; 
    if (s <= 60) return { level: 'Moderate', color: '#f59e0b' };
    if (s <= 80) return { level: 'High', color: '#ef4444' };
    return { level: 'Very High', color: '#a855f7' }; // purple-500
  };

  const { level, color } = getRiskDetails(score);
  const rotation = (score / 100) * 180 - 90;

  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const gaugeColors = {
      veryLow: '#10b981',
      low: '#2dd4bf',
      moderate: '#f59e0b',
      high: '#ef4444',
      veryHigh: '#a855f7'
  }

  return (
    <div className="flex flex-col items-center justify-center text-center w-full">
      <svg viewBox="0 0 200 115" className="w-full max-w-xs">
        {/* Gauge Arcs */}
        <path d={describeArc(100, 100, 70, 180, 216)} fill="none" stroke={gaugeColors.veryLow} strokeWidth="20" />
        <path d={describeArc(100, 100, 70, 216, 252)} fill="none" stroke={gaugeColors.low} strokeWidth="20" />
        <path d={describeArc(100, 100, 70, 252, 288)} fill="none" stroke={gaugeColors.moderate} strokeWidth="20" />
        <path d={describeArc(100, 100, 70, 288, 324)} fill="none" stroke={gaugeColors.high} strokeWidth="20" />
        <path d={describeArc(100, 100, 70, 324, 360)} fill="none" stroke={gaugeColors.veryHigh} strokeWidth="20" />
        
        {/* Needle */}
        <g transform={`rotate(${rotation} 100 100)`}>
          <polygon points="100,25 106,100 94,100" fill="#e6edf3" />
          <circle cx="100" cy="100" r="8" fill="#e6edf3" />
          <circle cx="100" cy="100" r="5" fill="#30363d" />
        </g>
      </svg>
      <div className="mt-[-20px] relative z-10">
         <p className="text-5xl font-bold" style={{ color }}>{score}</p>
         <p className="font-semibold text-lg" style={{ color }}>{level} Risk</p>
      </div>
    </div>
  );
};

export default RiskGauge;