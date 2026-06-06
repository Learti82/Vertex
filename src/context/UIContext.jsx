import { createContext, useCallback, useContext, useState } from 'react'

const UIContext = createContext(null)

let idCounter = 0

export function UIProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const [modal, setModal] = useState(null) // 'signin' | 'demo' | null

  const removeToast = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const toast = useCallback(
    (message, type = 'success') => {
      const id = ++idCounter
      setToasts((t) => [...t, { id, message, type }])
      setTimeout(() => removeToast(id), 3500)
    },
    [removeToast]
  )

  const openModal = useCallback((name) => setModal(name), [])
  const closeModal = useCallback(() => setModal(null), [])

  return (
    <UIContext.Provider
      value={{ toasts, toast, removeToast, modal, openModal, closeModal }}
    >
      {children}
    </UIContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useUI = () => {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used within UIProvider')
  return ctx
}
