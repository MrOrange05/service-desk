import { Alert } from 'antd';

const PageValidation = ({ errors }: { errors: string[] }) => {
  if (!errors.length) return null;
  
  return (
    <Alert
      message="Ошибки валидации"
      description={
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          {errors.map((err, i) => <li key={i}>{err}</li>)}
        </ul>
      }
      type="warning"
      showIcon
      style={{ marginBottom: '20px' }}
    />
  );
};

export default PageValidation;