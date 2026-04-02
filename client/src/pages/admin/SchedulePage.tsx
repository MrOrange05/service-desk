import { Typography, Card, Table, Button, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const { Title } = Typography;

const AdminSchedulePage = () => {
  const scheduleData = [
    { key: '1', date: '26.03.2026', time: '10:00 - 11:00', client: 'Анна Смирнова', trainer: 'Елена Петрова', status: 'confirmed' },
    { key: '2', date: '26.03.2026', time: '11:00 - 12:00', client: 'Мария Иванова', trainer: 'Елена Петрова', status: 'confirmed' },
  ];

  const columns = [
    { title: 'Дата', dataIndex: 'date', key: 'date' },
    { title: 'Время', dataIndex: 'time', key: 'time' },
    { title: 'Клиент', dataIndex: 'client', key: 'client' },
    { title: 'Тренер', dataIndex: 'trainer', key: 'trainer' },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: () => <Tag color="green">Подтверждено</Tag>
    },
    {
      title: 'Действия',
      key: 'actions',
      render: () => <Button type="link">Редактировать</Button>
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Управление расписанием</Title>
        <Button type="primary" icon={<PlusOutlined />}>Добавить занятие</Button>
      </div>
      
      <Card>
        <Table columns={columns} dataSource={scheduleData} pagination={{ pageSize: 10 }} />
      </Card>
    </div>
  );
};

export default AdminSchedulePage;