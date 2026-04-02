import { Typography } from 'antd';

const { Title } = Typography;

const StudentSchedulePage = () => {
  return (
    <div>
      <Title level={2}>Мое расписание</Title>
      <p>Здесь будет расписание занятий для клиента</p>
    </div>
  );
};

export default StudentSchedulePage;