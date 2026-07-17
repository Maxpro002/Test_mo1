import React from 'react';
import { Layout, Menu, theme, Grid, Drawer, Button } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Calculate from './pages/Calculate';
import FetchApi from './pages/FetchApi';
import NotFound from './pages/NotFound';

const { Header, Content } = Layout;

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const screens = Grid.useBreakpoint();
  const [open, setOpen] = React.useState(false);
  const [radius, setRadius] = React.useState(null);
  const [height, setHeight] = React.useState(null);
  const [result, setResult] = React.useState(null);
  const {
    token: { colorBgContainer, colorPrimary },
  } = theme.useToken();

  const selectedKey = location.pathname === '/calculate'
    ? 'calculate'
    : location.pathname === '/fetch-api'
      ? 'fetch-api'
      : 'home';

  const menuItems = [
    { key: 'home', label: 'Home' },
    { key: 'calculate', label: 'Calculate' },
    { key: 'fetch-api', label: 'Fetch API' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: colorPrimary, padding: '0 16px' }}>
        {screens.md ? (
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[selectedKey]}
            onClick={({ key }) => navigate(key === 'home' ? '/' : `/${key}`)}
            items={menuItems}
            style={{ flex: 1, minWidth: 0, background: 'transparent' }}
          />
        ) : (
          <>
            <Button type="text" icon={<MenuOutlined style={{ color: '#fff', fontSize: 20 }} />} onClick={() => setOpen(true)} />
            <Drawer placement="left" onClose={() => setOpen(false)} open={open}>
              <Menu
                mode="vertical"
                selectedKeys={[selectedKey]}
                onClick={({ key }) => {
                  setOpen(false);
                  navigate(key === 'home' ? '/' : `/${key}`);
                }}
                items={menuItems}
              />
            </Drawer>
          </>
        )}
      </Header>
      <Content style={{ padding: 24, background: colorBgContainer }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/calculate"
              element={
                <Calculate
                  radius={radius}
                  setRadius={setRadius}
                  height={height}
                  setHeight={setHeight}
                  result={result}
                  setResult={setResult}
                />
              }
            />
            <Route path="/fetch-api" element={<FetchApi />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Content>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
