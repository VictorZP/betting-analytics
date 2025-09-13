import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Tag } from 'antd';
import { AddBetModal } from '../components/modals/AddBetModal';

export const BetsPage: React.FC = () => {
  const [bets, setBets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const fetchBets = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/bets');
      const data = await response.json();
      setBets(data);
    } catch (error) {
      console.error('Error fetching bets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBets();
  }, []);

  const columns = [
    {
      title: 'Матч',
      dataIndex: 'match',
      key: 'match',
    },
    {
      title: 'Тип ставки',
      dataIndex: 'bet_type',
      key: 'bet_type',
    },
    {
      title: 'Коэффициент',
      dataIndex: 'odds',
      key: 'odds',
    },
    {
      title: 'Сумма',
      dataIndex: 'stake',
      key: 'stake',
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={
          status === 'won' ? 'green' :
          status === 'lost' ? 'red' :
          'blue'
        }>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (text: string, record: any) => (
        <Space>
          <Button type="link" onClick={() => console.log('Edit', record)}>
            Редактировать
          </Button>
          <Button type="link" danger onClick={() => console.log('Delete', record)}>
            Удалить
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setModalVisible(true)}>
          Добавить ставку
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={bets}
        loading={loading}
        rowKey="id"
      />

      <AddBetModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          fetchBets();
        }}
        tournamentId={1} // TODO: Получать ID текущего турнира
      />
    </div>
  );
};