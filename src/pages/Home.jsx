import { Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <Card title="สูตรปริมาตรทรงกระบอก" bordered={false} style={{ maxWidth: 720 }}>
      <Title level={2}>ผลลัพธ์ = π × รัศมี² × ความสูง</Title>
      <Paragraph>หน้า Home แสดงสูตรพื้นฐานของการคำนวณปริมาตรทรงกระบอกแบบสั้นและอ่านง่าย</Paragraph>
    </Card>
  );
}
