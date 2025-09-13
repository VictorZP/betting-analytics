import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const data = [
  { date: '2023-01', value: 100000 },
  { date: '2023-02', value: 105000 },
  { date: '2023-03', value: 115000 },
  { date: '2023-04', value: 125000 },
];

export const BetChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#48BB78"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};