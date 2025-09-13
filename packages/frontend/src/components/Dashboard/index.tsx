import React from 'react';
import { useQuery } from '@tanstack/react-query';
import StatsCard from './StatsCard';
import BetsTable from './BetsTable';
import { Chart } from './Chart';

const Dashboard: React.FC = () => {
  const { data: stats } = useQuery(['dashboard-stats'], async () => {
    const response = await fetch('http://localhost:3001/api/stats');
    return response.json();
  });

  return (
    <div className="space-y-6">
      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Прибыль"
          value={stats?.profit || 0}
          change={stats?.profitChange || '+0%'}
          type="currency"
        />
        <StatsCard
          title="ROI"
          value={stats?.roi || 0}
          change={stats?.roiChange || '+0%'}
          type="percentage"
        />
        <StatsCard
          title="Результаты"
          value={`${stats?.wins || 0}/${stats?.total || 0}`}
          type="ratio"
        />
        <StatsCard
          title="WinRate"
          value={stats?.winRate || 0}
          type="percentage"
        />
      </div>

      {/* График */}
      <div className="bg-dark-200 rounded-lg p-4">
        <Chart data={stats?.chartData || []} />
      </div>

      {/* Таблица ставок */}
      <div className="bg-dark-200 rounded-lg p-4">
        <BetsTable />
      </div>
    </div>
  );
};

export default Dashboard;