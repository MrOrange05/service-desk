import { Layout, Typography, Button, Space } from 'antd';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const { Header, Content } = Layout;
const { Title } = Typography;

const AppLayout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderBottom: '1px solid #f0f0f0', padding: '0 24px' }}>
        <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
          Stretch Studio
        </Title>
        <Space>
          <span>{user?.displayName || 'Пользователь'}</span>
          <Button onClick={() => { logout(); navigate('/login'); }}>Выйти</Button>
        </Space>
      </Header>
      <Content style={{ padding: '24px', background: '#f5f5f5' }}>
        <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', minHeight: 'calc(100vh - 112px)' }}>
          <Outlet />
        </div>
      </Content>
    </Layout>
  );
};

export default AppLayout;