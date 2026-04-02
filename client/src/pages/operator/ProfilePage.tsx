import { Typography, Card, Descriptions, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { Title } = Typography;

const OperatorProfilePage = () => {
  return (
    <div>
      <Title level={2}>Мой профиль (тренер)</Title>
      <Card>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Avatar size={100} icon={<UserOutlined />} />
        </div>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Имя">Елена Петрова</Descriptions.Item>
          <Descriptions.Item label="Email">elena@example.com</Descriptions.Item>
          <Descriptions.Item label="Роль">Тренер</Descriptions.Item>
          <Descriptions.Item label="Специализация">Растяжка, Йога</Descriptions.Item>
          <Descriptions.Item label="Опыт">5 лет</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default OperatorProfilePage;