import { Alert } from 'antd';

const PageError = ({ message = 'Произошла ошибка', description }: { message?: string; description?: string }) => {
  return (
    <Alert
      message={message}
      description={description}
      type="error"
      showIcon
      style={{ margin: '20px' }}
    />
  );
};

export default PageError;