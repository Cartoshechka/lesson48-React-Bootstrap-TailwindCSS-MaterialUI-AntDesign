import { Layout, Menu } from 'antd'
import {
  HomeOutlined,
  InfoCircleOutlined,
  MailOutlined,
} from '@ant-design/icons'

const { Header } = Layout

const AntdHeader = () => {
  const menuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: 'about',
      icon: <InfoCircleOutlined />,
      label: 'About Us',
    },
    {
      key: 'contact',
      icon: <MailOutlined />,
      label: 'Contacts',
    },
  ]

  return (
    <Header style={{ marginBottom: '2rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700 }}>
          Ant Design Demo
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['home']}
          items={menuItems}
          style={{ flex: 1, minWidth: 0, justifyContent: 'flex-end' }}
        />
      </div>
    </Header>
  )
}

export default AntdHeader
