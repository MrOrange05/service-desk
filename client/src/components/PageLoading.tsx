import { Spin } from 'antd';

const PageLoading = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: '400px' }}>
      <Spin size="large" tip="Загрузка..." />
    </div>
  );
};

export default PageLoading;