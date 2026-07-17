import { useEffect, useState } from 'react';
import { Alert, Card, Col, Image, Row, Spin } from 'antd';

const { Meta } = Card;

export default function FetchApi() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to load products');
        }
        return res.json();
      })
      .then((data) => {
        if (!ignore) {
          setProducts(data);
        }
      })
      .catch(() => {
        if (!ignore) {
          setError('ไม่สามารถโหลดข้อมูลจาก Fake Store API ได้');
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '24px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return <Alert type="error" message={error} />;
  }

  return (
    <div>
      <h1>Fake Store Products</h1>
      <Row gutter={[16, 16]}>
        {products.map((product) => (
          <Col key={product.id} xs={24} sm={12} lg={6}>
            <Card
              hoverable
              cover={
                <Image
                  src={product.image}
                  alt={product.title}
                  preview={false}
                  style={{ height: 220, objectFit: 'contain', padding: 12 }}
                />
              }
            >
              <Meta
                title={product.title}
                description={
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 8 }}>฿{product.price}</div>
                    <div
                      style={{
                        color: '#666',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {product.description}
                    </div>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
