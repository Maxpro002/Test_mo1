import { useEffect, useState } from 'react';
import { Alert, Button, Card, Form, InputNumber, Typography } from 'antd';

const { Title } = Typography;

export default function Calculate() {
  const [radius, setRadius] = useState(null);
  const [height, setHeight] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    const r = Number(radius);
    const h = Number(height);

    if (radius === null || height === null || radius === '' || height === '') {
      setResult(null);
      return;
    }

    if (Number.isNaN(r) || Number.isNaN(h)) {
      setResult(null);
      setError('กรุณากรอกตัวเลขที่ถูกต้องสำหรับรัศมีและความสูง');
      return;
    }
    if (r < 0 || h < 0) {
      setResult(null);
      setError('ค่าต้องไม่เป็นลบ');
      return;
    }

    const volume = Math.PI * r * r * h;
    setResult(volume.toFixed(2));
  }, [radius, height]);

  const clear = () => {
    setRadius(null);
    setHeight(null);
    setResult(null);
    setError('');
  };

  return (
    <Card title="คำนวณปริมาตรทรงกระบอก" bordered={false} style={{ maxWidth: 720 }}>
      <Title level={3}>ใส่ค่ารัศมีและความสูงเพื่อดูผลลัพธ์</Title>
      <Form layout="vertical">
        <Form.Item label="รัศมี (radius)">
          <InputNumber
            min={0}
            step="any"
            value={radius}
            onChange={setRadius}
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item label="ความสูง (height)">
          <InputNumber
            min={0}
            step="any"
            value={height}
            onChange={setHeight}
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item label="ผลลัพธ์">
          <InputNumber
            value={result !== null ? Number(result) : null}
            readOnly
            style={{ width: '100%' }}
            placeholder="ผลลัพธ์จะปรากฏที่นี่"
          />
        </Form.Item>
        <Form.Item>
          <Button onClick={clear}>ล้าง</Button>
        </Form.Item>
      </Form>

      {error ? <Alert type="error" message={error} /> : null}
    </Card>
  );
}
