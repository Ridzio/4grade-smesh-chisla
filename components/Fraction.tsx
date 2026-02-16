
// Fix: Use namespace import for React to ensure JSX.IntrinsicElements is correctly resolved.
import * as React from 'react';
import { FractionProps } from '../types';

export const Fraction = ({ numerator, denominator, whole, size = 'md' }: FractionProps) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  return (
    <span className={`inline-flex items-center whitespace-nowrap math-font font-bold ${sizeClasses[size]} leading-none`}>
      {whole !== undefined && (
        <span className="mr-0.5 self-center">{whole}</span>
      )}
      <span className="fraction self-center">
        <span className="fraction-numerator">{numerator}</span>
        <span className="fraction-denominator">{denominator}</span>
      </span>
    </span>
  );
};