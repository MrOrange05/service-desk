import { Typography, Card, Descriptions, Button, Space, Tag } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';

const { Title } = Typography;

const TicketDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate(-1)}
        style={{ marginBottom: 20 }}
      >
        Назад
      </Button>
      
      <Title level={2}>Детали занятия #{id}</Title>
      
      <Card>
        <Descriptions bordered column={1}>
          <Descriptions.Item label="Тип занятия">Растяжка</Descriptions.Item>
          <Descriptions.Item label="Дата и время">26 марта 2026, 10:00 - 11:00</Descriptions.Item>
          <Descriptions.Item label="Тренер">Елена Петрова</Descriptions.Item>
          <Descriptions.Item label="Клиент">Анна Смирнова</Descriptions.Item>
          <Descriptions.Item label="Локация">Зал 1</Descriptions.Item>
          <Descriptions.Item label="Статус"><Tag color="green">Подтверждено</Tag></Descriptions.Item>
        </Descriptions>
        
        <Space style={{ marginTop: 24 }}>
          <Button type="primary">Подтвердить</Button>
          <Button danger>Отменить</Button>
        </Space>
      </Card>
    </div>
  );
};

export default TicketDetailPage;