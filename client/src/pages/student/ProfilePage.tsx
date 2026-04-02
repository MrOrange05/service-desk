import { Typography, Card, Descriptions, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { Title } = Typography;

const StudentProfilePage = () => {
  return (
    <div>
      <Title level={2}>Мой профиль</Title>
      <Card>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Avatar size={100} icon={<UserOutlined />} />
        </div>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Имя">Анна Смирнова</Descriptions.Item>
          <Descriptions.Item label="Email">anna@example.com</Descriptions.Item>
          <Descriptions.Item label="Роль">Клиент</Descriptions.Item>
          <Descriptions.Item label="Дата регистрации">01.03.2026</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default StudentProfilePage;