import React from 'react';
import { useQuery } from '@tanstack/react-query';
import StatCard from '../components/StatCard';
import AccountsTable from '../components/AccountsTable';
import AddAccountModal from '../components/Modals/AddAccountModal';

const Accounts: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  
  const { data: accounts, isLoading } = useQuery(['accounts'], () =>
    fetch('/api/accounts').then(res => res.json())
  );

  const totalBalance = accounts?.reduce((sum: number, account: any) => 
    sum + account.balance * account.exchangeRate, 0
  ) || 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Счета в БК</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg"
        >
          Добавить счёт
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Общий баланс (USD)"
          value={`$${totalBalance.toFixed(2)}`}
          className="bg-dark-200"
        />
        <StatCard
          title="Активные счета"
          value={accounts?.filter((a: any) => a.status === 'active').length || 0}
          className="bg-dark-200"
        />
        <StatCard
          title="Общий профит (USD)"
          value={`$${(accounts?.reduce((sum: number, account: any) => 
            sum + account.profit * account.exchangeRate, 0) || 0).toFixed(2)}`}
          className="bg-dark-200"
        />
      </div>

      <div className="bg-dark-200 rounded-lg overflow-hidden">
        <AccountsTable accounts={accounts || []} isLoading={isLoading} />
      </div>

      <AddAccountModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default Accounts;