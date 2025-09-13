import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Tag } from 'antd';
import { AddTournamentModal } from '../components/modals/AddTournamentModal';

export const TournamentsPage: React.FC = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const fetchTournaments = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tournaments');
      const data = await response.json();
      setTournaments(data);
    } catch (error) {
      console.error('Error fetching tournaments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const columns = [
    {
      title: 'Название',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Вид спорта',
      dataIndex: 'sport',
      key: 'sport',
    },
    {
      title: 'Дата начала',
      dataIndex: 'start_date',
      key: 'start_date',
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
          Добавить турнир
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={tournaments}
        loading={loading}
        rowKey="id"
      />

      <AddTournamentModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          fetchTournaments();
        }}
      />
    </div>
  );
};