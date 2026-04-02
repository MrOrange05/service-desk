import { Typography, Card, Row, Col, Statistic } from 'antd';
import { UserOutlined, CalendarOutlined, CheckCircleOutlined, TeamOutlined } from '@ant-design/icons';

const { Title } = Typography;

const AdminDashboardPage = () => {
  return (
    <div>
      <Title level={2}>Главная панель администратора</Title>
      
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Всего пользователей" value={156} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Активных тренеров" value={8} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Всего занятий" value={342} prefix={<CalendarOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Завершено занятий" value={289} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboardPage;