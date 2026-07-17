import { createContext, type PropsWithChildren, useContext, useState } from 'react'

interface LoadingContextType {
  isLoading:    boolean
  percent:      number
  setIsLoading: (v: boolean) => void
  setPercent:   (v: number)  => void
}

export const LoadingContext = createContext<LoadingContextType | null>(null)

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true)
  const [percent,   setPercent]   = useState(0)

  return (
    <LoadingContext.Provider value={{ isLoading, percent, setIsLoading, setPercent }}>
      {children}
    </LoadingContext.Provider>
  )
}

export const useLoading = () => {
  const ctx = useContext(LoadingContext)
  if (!ctx) throw new Error('useLoading must be used within LoadingProvider')
  return ctx
}
