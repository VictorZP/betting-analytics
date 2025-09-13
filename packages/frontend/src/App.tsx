import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { TournamentsPage } from './pages/Tournaments';
import { BetsPage } from './pages/Bets';

const { Header, Content } = Layout;

const App: React.FC = () => {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header>
          <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']}>
            <Menu.Item key="1">
              <Link to="/">Турниры</Link>
            </Menu.Item>
            <Menu.Item key="2">
              <Link to="/bets">Ставки</Link>
            </Menu.Item>
          </Menu>
        </Header>
        <Content>
          <Routes>
            <Route path="/" element={<TournamentsPage />} />
            <Route path="/bets" element={<BetsPage />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
};

export default App;