import React from 'react';
import { Account } from '../../types';

interface AccountsTableProps {
  accounts: Account[];
  isLoading: boolean;
}

const AccountsTable: React.FC<AccountsTableProps> = ({ accounts, isLoading }) => {
  if (isLoading) {
    return <div className="p-4 text-gray-400">Загрузка...</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-dark-300">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Идентификатор
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Валюта
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Баланс
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Профит
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Статус
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Действия
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {accounts.map((account) => (
            <tr key={account.id} className="hover:bg-dark-300">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                {account.identifier}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                {account.currency}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                {account.balance.toFixed(2)} {account.currency}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={account.profit >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {account.profit.toFixed(2)} {account.currency}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  account.status === 'active' 
                    ? 'bg-green-900 text-green-200' 
                    : 'bg-red-900 text-red-200'
                }`}>
                  {account.status === 'active' ? 'Активен' : 'Неактивен'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                <button 
                  className="text-primary-400 hover:text-primary-300 mr-3"
                  onClick={() => {/* Добавить редактирование */}}
                >
                  Изменить
                </button>
                <button 
                  className="text-red-400 hover:text-red-300"
                  onClick={() => {/* Добавить удаление */}}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AccountsTable;