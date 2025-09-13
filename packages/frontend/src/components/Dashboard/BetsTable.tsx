import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';

interface Bet {
  id: number;
  date: string;
  tournament: string;
  team1: string;
  team2: string;
  bet: string;
  value: number;
  amount: number;
  currency: string;
  result: 'WIN' | 'LOSE';
}

const BetsTable: React.FC = () => {
  const { data: bets } = useQuery<Bet[]>(['bets'], async () => {
    const response = await fetch('http://localhost:3001/api/bets');
    return response.json();
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Дата
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Турнир
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Матч
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Ставка
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Сумма
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Результат
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {bets?.map((bet) => (
            <tr key={bet.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {format(new Date(bet.date), 'dd.MM.yyyy HH:mm')}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {bet.tournament}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {bet.team1} vs {bet.team2}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {bet.bet} {bet.value}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {bet.amount} {bet.currency}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  bet.result === 'WIN' 
                    ? 'bg-green-900 text-green-200' 
                    : 'bg-red-900 text-red-200'
                }`}>
                  {bet.result}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BetsTable;