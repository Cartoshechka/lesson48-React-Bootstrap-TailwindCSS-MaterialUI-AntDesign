import { useUI, type UILibrary } from '../context/UIContext'
// Material UI
import {
  Button as MUIButton,
  Box as MUIBox,
  Typography as MUITypography,
  Stack as MUIStack,
} from '@mui/material'
// Ant Design
import {
  Button as AntButton,
  Typography as AntTypography,
  Flex as AntFlex,
} from 'antd'
// React Bootstrap
import { Button as BSButton, Container as BSContainer } from 'react-bootstrap'

const UISelector = () => {
  const { currentUI, setCurrentUI } = useUI()

  const libraries: { id: UILibrary; name: string }[] = [
    { id: 'mui', name: 'Material UI' },
    { id: 'tailwind', name: 'Tailwind CSS' },
    { id: 'antd', name: 'Ant Design' },
    { id: 'bootstrap', name: 'Bootstrap' },
  ]

  const handleSwitch = (id: UILibrary) => setCurrentUI(id)

  const renderContent = () => {
    switch (currentUI) {
      case 'mui':
        return (
          <MUIBox
            sx={{
              textAlign: 'center',
              py: 4,
              bgcolor: 'background.paper',
              borderRadius: 2,
              boxShadow: 1,
              mb: 4,
            }}
          >
            <MUITypography
              variant="h4"
              component="h2"
              gutterBottom
              fontWeight="bold"
              color="primary"
            >
              Choose UI Library
            </MUITypography>
            <MUIStack direction="row" spacing={2} justifyContent="center">
              {libraries.map((lib) => (
                <MUIButton
                  key={lib.id}
                  onClick={() => handleSwitch(lib.id)}
                  className={`!px-6 !py-3 !rounded-lg !font-semibold transition-all duration-300 transform hover:scale-105 ${
                    currentUI === lib.id
                      ? '!bg-teal-500 !text-white !shadow-lg !shadow-teal-500/50'
                      : '!bg-slate-700 !text-slate-200 hover:!bg-slate-600 !border !border-slate-600'
                  }`}
                  sx={{ textTransform: 'none' }}
                >
                  {lib.name}
                </MUIButton>
              ))}
            </MUIStack>
          </MUIBox>
        )

      case 'antd':
        return (
          <div
            style={{
              textAlign: 'center',
              padding: '2rem',
              background: '#fff',
              borderRadius: '8px',
              marginBottom: '2rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          >
            <AntTypography.Title
              level={2}
              style={{ marginBottom: '1.5rem', color: '#1890ff' }}
            >
              Choose UI Library
            </AntTypography.Title>
            <AntFlex gap="middle" justify="center">
              {libraries.map((lib) => (
                <AntButton
                  key={lib.id}
                  onClick={() => handleSwitch(lib.id)}
                  className={`!px-6 !py-3 !rounded-lg !font-semibold transition-all duration-300 transform hover:scale-105 !h-auto ${
                    currentUI === lib.id
                      ? '!bg-teal-500 !text-white !shadow-lg !shadow-teal-500/50 !border-teal-500'
                      : '!bg-slate-700 !text-slate-200 hover:!bg-slate-600 !border !border-slate-600'
                  }`}
                >
                  {lib.name}
                </AntButton>
              ))}
            </AntFlex>
          </div>
        )

      case 'bootstrap':
        return (
          <BSContainer className="py-5 text-center bg-light rounded shadow-sm mb-4">
            <h2 className="mb-4 fw-bold text-primary">Choose UI Library</h2>
            <div className="d-flex gap-3 justify-content-center">
              {libraries.map((lib) => (
                <BSButton
                  key={lib.id}
                  onClick={() => handleSwitch(lib.id)}
                  className={`!px-6 !py-3 !rounded-lg !font-semibold transition-all duration-300 transform hover:scale-105 !border-0 ${
                    currentUI === lib.id
                      ? '!bg-teal-500 !text-white !shadow-lg !shadow-teal-500/50'
                      : '!bg-slate-700 !text-slate-200 hover:!bg-slate-600 !border !border-slate-600'
                  }`}
                >
                  {lib.name}
                </BSButton>
              ))}
            </div>
          </BSContainer>
        )

      case 'tailwind':
      default:
        // Tailwind styling
        return (
          <div className="py-8 text-center bg-light rounded-xl shadow-lg mb-8 border border-slate-700">
            <h2 className="text-3xl font-bold text-primary mb-6 font-sans">
              Choose UI Library
            </h2>
            <div className="flex gap-4 justify-center flex-wrap">
              {libraries.map((lib) => (
                <button
                  key={lib.id}
                  onClick={() => handleSwitch(lib.id)}
                  className={`!px-6 !py-3 !rounded-lg !font-semibold transition-all duration-300 transform hover:scale-105 ${
                    currentUI === lib.id
                      ? '!bg-teal-500 !text-white !shadow-lg !shadow-teal-500/50'
                      : '!bg-slate-700 !text-slate-200 hover:!bg-slate-600 !border !border-slate-600'
                  }`}
                >
                  {lib.name}
                </button>
              ))}
            </div>
          </div>
        )
    }
  }

  return <>{renderContent()}</>
}

export default UISelector
