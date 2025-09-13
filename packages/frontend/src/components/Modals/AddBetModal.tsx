import React, { useState } from 'react';
import {
  Modal,
  Button,
  Form,
  Input,
  Select,
  InputNumber,
  message,
} from 'antd';

interface AddBetModalProps {
  visible: boolean;
  onClose: () => void;
  tournamentId: number;
}

export const AddBetModal: React.FC<AddBetModalProps> = ({
  visible,
  onClose,
  tournamentId,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    try {
      setLoading(true);
      const betData = {
        ...values,
        tournament_id: tournamentId,
        status: 'pending',
      };
      
      // TODO: Здесь будет API запрос для создания ставки
      await fetch('/api/bets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(betData),
      });

      message.success('Ставка успешно создана');
      form.resetFields();
      onClose();
    } catch (error) {
      message.error('Ошибка при создании ставки');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Добавить ставку"
      open={visible}
      onCancel={onClose}
      footer={null}
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item
          name="match"
          label="Матч"
          rules={[{ required: true, message: 'Введите название матча' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="bet_type"
          label="Тип ставки"
          rules={[{ required: true, message: 'Выберите тип ставки' }]}
        >
          <Select>
            <Select.Option value="win">Победа</Select.Option>
            <Select.Option value="draw">Ничья</Select.Option>
            <Select.Option value="total">Тотал</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="odds"
          label="Коэффициент"
          rules={[{ required: true, message: 'Введите коэффициент' }]}
        >
          <InputNumber min={1} step={0.01} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="stake"
          label="Сумма ставки"
          rules={[{ required: true, message: 'Введите сумму ставки' }]}
        >
          <InputNumber min={1} step={0.01} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="bookmaker"
          label="Букмекер"
          rules={[{ required: true, message: 'Введите букмекера' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Добавить ставку
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};