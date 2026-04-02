import { Empty } from 'antd';

const PageEmpty = ({ description = 'Нет данных' }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: '400px' }}>
      <Empty description={description} />
    </div>
  );
};

export default PageEmpty;