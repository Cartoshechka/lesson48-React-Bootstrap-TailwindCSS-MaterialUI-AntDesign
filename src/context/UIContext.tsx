import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type UILibrary = 'mui' | 'tailwind' | 'antd' | 'bootstrap'

interface UIContextType {
  currentUI: UILibrary
  setCurrentUI: (ui: UILibrary) => void
}

const UIContext = createContext<UIContextType | undefined>(undefined)

export const UIProvider = ({ children }: { children: ReactNode }) => {
  const [currentUI, setCurrentUI] = useState<UILibrary>('mui')

  return (
    <UIContext.Provider value={{ currentUI, setCurrentUI }}>
      {children}
    </UIContext.Provider>
  )
}

export const useUI = () => {
  const context = useContext(UIContext)
  if (!context) {
    throw new Error('useUI must be used within UIProvider')
  }
  return context
}
