import { useUI } from './context/UIContext'
import UISelector from './components/UISelector'

// Material UI
import MUIHeader from './components/MUI/Header'
import MUICard from './components/MUI/Card'
import MUIForm from './components/MUI/Form'

// Tailwind CSS
import TailwindHeader from './components/TailwindCSS/Header'
import TailwindCard from './components/TailwindCSS/Card'
import TailwindForm from './components/TailwindCSS/Form'

// Ant Design
import AntdHeader from './components/AntDesign/Header'
import AntdCard from './components/AntDesign/Card'
import AntdForm from './components/AntDesign/Form'

// Bootstrap
import BootstrapHeader from './components/Bootstrap/Header'
import BootstrapCard from './components/Bootstrap/Card'
import BootstrapForm from './components/Bootstrap/Form'

// Імпорт стилів для Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
  const { currentUI } = useUI()

  // Дані для карток
  const cardData = {
    title: 'Beautiful Component',
    description:
      'This is an example card created using different UI libraries. Each has its own unique style!',
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
  }

  // Рендер компонентів на основі вибраної бібліотеки
  const renderComponents = () => {
    switch (currentUI) {
      case 'mui':
        return (
          <>
            <MUIHeader />
            <div style={{ padding: '2rem' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '2rem',
                  justifyContent: 'center',
                  marginBottom: '3rem',
                  flexWrap: 'wrap',
                }}
              >
                <MUICard {...cardData} />
                <MUICard {...cardData} title="Another Card" />
                <MUICard {...cardData} title="Third Card" />
              </div>
              <MUIForm />
            </div>
          </>
        )

      case 'tailwind':
        return (
          <>
            <TailwindHeader />
            <div className="px-8">
              <div className="flex gap-8 justify-center mb-12 flex-wrap">
                <TailwindCard {...cardData} />
                <TailwindCard {...cardData} title="Another Card" />
                <TailwindCard {...cardData} title="Third Card" />
              </div>
              <TailwindForm />
            </div>
          </>
        )

      case 'antd':
        return (
          <>
            <AntdHeader />
            <div style={{ padding: '2rem' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '2rem',
                  justifyContent: 'center',
                  marginBottom: '3rem',
                  flexWrap: 'wrap',
                }}
              >
                <AntdCard {...cardData} />
                <AntdCard {...cardData} title="Another Card" />
                <AntdCard {...cardData} title="Third Card" />
              </div>
              <AntdForm />
            </div>
          </>
        )

      case 'bootstrap':
        return (
          <>
            <BootstrapHeader />
            <div className="px-4">
              <div className="d-flex gap-4 justify-content-center mb-5 flex-wrap">
                <BootstrapCard {...cardData} />
                <BootstrapCard {...cardData} title="Another Card" />
                <BootstrapCard {...cardData} title="Third Card" />
              </div>
              <BootstrapForm />
            </div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <UISelector />
      {renderComponents()}
    </div>
  )
}

export default App
