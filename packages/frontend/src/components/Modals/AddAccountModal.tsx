import React from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface AddAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddAccountModal: React.FC<AddAccountModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = React.useState({
    identifier: '',
    currency: '',
    password: '',
    balance: 0,
  });

  const queryClient = useQueryClient();

  const addAccountMutation = useMutation(
    (data: typeof formData) =>
      fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).then(res => res.json()),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['accounts']);
        onClose();
        setFormData({ identifier: '', currency: '', password: '', balance: 0 });
      },
    }
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-dark-200 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-white mb-4">Добавить новый счёт</h2>
        
        <form onSubmit={(e) => {
          e.preventDefault();
          addAccountMutation.mutate(formData);
        }}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">
                Идентификатор
              </label>
              <input
                type="text"
                className="w-full bg-dark-300 border border-gray-700 rounded-lg px-3 py-2 text-white"
                value={formData.identifier}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  identifier: e.target.value
                }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">
                Валюта
              </label>
              <input
                type="text"
                className="w-full bg-dark-300 border border-gray-700 rounded-lg px-3 py-2 text-white"
                value={formData.currency}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  currency: e.target.value
                }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">
                Пароль
              </label>
              <input
                type="password"
                className="w-full bg-dark-300 border border-gray-700 rounded-lg px-3 py-2 text-white"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  password: e.target.value
                }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">
                Начальный баланс
              </label>
              <input
                type="number"
                className="w-full bg-dark-300 border border-gray-700 rounded-lg px-3 py-2 text-white"
                value={formData.balance}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  balance: parseFloat(e.target.value)
                }))}
                required
              />
            </div>
          </div>

          <div className="flex justify-end mt-6 space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-400 hover:text-white"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              disabled={addAccountMutation.isLoading}
            >
              {addAccountMutation.isLoading ? 'Добавление...' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAccountModal;