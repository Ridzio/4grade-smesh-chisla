
// Fix: Use namespace import for React to ensure JSX.IntrinsicElements is correctly resolved.
import * as React from 'react';

interface VisualizerProps {
  numerator: number;
  denominator: number;
  whole?: number;
  type?: 'circle' | 'rectangle';
}

// Standardized React import to fix JSX.IntrinsicElements errors for SVG and HTML tags.
export const FractionVisualizer = ({ numerator, denominator, whole = 0, type = 'circle' }: VisualizerProps) => {
  const totalShapes = whole + (numerator > 0 ? 1 : 0);
  
  const renderCircle = (numFilled: number, den: number, key: number) => {
    const radius = 40;
    const center = 50;
    const slices = [];
    
    for (let i = 0; i < den; i++) {
      const startAngle = (i * 360) / den - 90;
      const endAngle = ((i + 1) * 360) / den - 90;
      const x1 = center + radius * Math.cos((startAngle * Math.PI) / 180);
      const y1 = center + radius * Math.sin((startAngle * Math.PI) / 180);
      const x2 = center + radius * Math.cos((endAngle * Math.PI) / 180);
      const y2 = center + radius * Math.sin((endAngle * Math.PI) / 180);
      
      const isLargeArc = 360 / den > 180 ? 1 : 0;
      const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${isLargeArc} 1 ${x2} ${y2} Z`;
      
      slices.push(
        <path
          key={i}
          d={pathData}
          fill={i < numFilled ? '#3b82f6' : '#e2e8f0'}
          stroke="#1e3a8a"
          strokeWidth="1"
        />
      );
    }
    
    return (
      <svg key={key} width="100" height="100" viewBox="0 0 100 100" className="inline-block m-1">
        {slices}
      </svg>
    );
  };

  const renderRectangle = (numFilled: number, den: number, key: number) => {
    const width = 80;
    const height = 40;
    const cellWidth = width / den;
    
    return (
      <svg key={key} width="100" height="60" viewBox="0 0 100 60" className="inline-block m-1">
        <rect x="10" y="10" width={width} height={height} fill="none" stroke="#1e3a8a" strokeWidth="2" />
        {Array.from({ length: den }).map((_, i) => (
          <rect
            key={i}
            x={10 + i * cellWidth}
            y="10"
            width={cellWidth}
            height={height}
            fill={i < numFilled ? '#10b981' : '#e2e8f0'}
            stroke="#1e3a8a"
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  };

  const shapes = [];
  // Render whole parts
  for (let i = 0; i < whole; i++) {
    shapes.push(type === 'circle' ? renderCircle(denominator, denominator, i) : renderRectangle(denominator, denominator, i));
  }
  // Render remaining fractional part
  if (numerator % denominator !== 0) {
    shapes.push(type === 'circle' ? renderCircle(numerator % denominator, denominator, 999) : renderRectangle(numerator % denominator, denominator, 999));
  } else if (numerator > 0 && whole === 0) {
     // Handle case like 5/5 where whole is 0 but we want to show 1 full shape
     shapes.push(type === 'circle' ? renderCircle(denominator, denominator, 998) : renderRectangle(denominator, denominator, 998));
  }

  return <div className="flex flex-wrap items-center justify-center p-4 bg-white rounded-xl shadow-inner">{shapes}</div>;
};