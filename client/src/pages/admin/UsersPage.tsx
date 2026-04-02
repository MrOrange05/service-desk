import { Typography, Card, Table, Button, Space, Tag, Input, Avatar } from 'antd';
import { SearchOutlined, PlusOutlined, UserOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Search } = Input;

const AdminUsersPage = () => {
  const usersData = [
    { key: '1', name: 'Анна Смирнова', email: 'anna@example.com', role: 'student', status: 'active' },
    { key: '2', name: 'Елена Петрова', email: 'elena@example.com', role: 'operator', status: 'active' },
    { key: '3', name: 'Иван Иванов', email: 'ivan@example.com', role: 'admin', status: 'active' },
  ];

  const columns = [
    {
      title: 'Пользователь',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          <span>{name}</span>
        </Space>
      )
    },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    {
      title: 'Роль',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        if (role === 'student') return <Tag color="blue">Клиент</Tag>;
        if (role === 'operator') return <Tag color="green">Тренер</Tag>;
        return <Tag color="red">Админ</Tag>;
      }
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => status === 'active' ? <Tag color="success">Активен</Tag> : <Tag color="default">Неактивен</Tag>
    },
    {
      title: 'Действия',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Button type="link" size="small">Редактировать</Button>
          <Button type="link" danger size="small">Удалить</Button>
        </Space>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Управление пользователями</Title>
        <Button type="primary" icon={<PlusOutlined />}>Добавить пользователя</Button>
      </div>
      
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Search placeholder="Поиск пользователей..." allowClear style={{ width: 300 }} />
        </div>
        <Table columns={columns} dataSource={usersData} pagination={{ pageSize: 10 }} />
      </Card>
    </div>
  );
};

export default AdminUsersPage;