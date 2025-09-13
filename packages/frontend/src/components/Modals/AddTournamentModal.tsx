import React, { useState } from 'react';
import {
  Modal,
  Button,
  Form,
  Input,
  DatePicker,
  message,
} from 'antd';

interface AddTournamentModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AddTournamentModal: React.FC<AddTournamentModalProps> = ({
  visible,
  onClose,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    try {
      setLoading(true);
      const tournamentData = {
        ...values,
        start_date: values.start_date.format('YYYY-MM-DD'),
      };
      
      // TODO: Здесь будет API запрос для создания турнира
      await fetch('/api/tournaments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(tournamentData),
      });

      message.success('Турнир успешно создан');
      form.resetFields();
      onClose();
    } catch (error) {
      message.error('Ошибка при создании турнира');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Добавить турнир"
      open={visible}
      onCancel={onClose}
      footer={null}
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item
          name="name"
          label="Название турнира"
          rules={[{ required: true, message: 'Введите название турнира' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="sport"
          label="Вид спорта"
          rules={[{ required: true, message: 'Введите вид спорта' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="start_date"
          label="Дата начала"
          rules={[{ required: true, message: 'Выберите дату начала' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Создать турнир
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};