import React from 'react';
import { formatCurrency, formatPercentage } from '../../utils/format';

interface StatsCardProps {
  title: string;
  value: number | string;
  change?: string;
  type: 'currency' | 'percentage' | 'ratio';
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, type }) => {
  const formattedValue = React.useMemo(() => {
    if (type === 'currency') return formatCurrency(Number(value));
    if (type === 'percentage') return formatPercentage(Number(value));
    return value;
  }, [value, type]);

  const isPositive = change?.startsWith('+');

  return (
    <div className="bg-dark-200 rounded-lg p-6">
      <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
      <div className="mt-2 flex items-baseline">
        <p className="text-2xl font-semibold text-white">
          {formattedValue}
        </p>
        {change && (
          <span className={`ml-2 text-sm ${
            isPositive ? 'text-green-500' : 'text-red-500'
          }`}>
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;