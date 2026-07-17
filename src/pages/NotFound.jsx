import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Card } from 'antd';

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <Card bordered={false} style={{ maxWidth: 720 }}>
      <Alert
        type="warning"
        showIcon
        message="404 - Not Found"
        description="ไม่พบหน้าที่คุณต้องการ ระบบจะกลับไปหน้า Home ใน 5 วินาที"
      />
    </Card>
  );
}
