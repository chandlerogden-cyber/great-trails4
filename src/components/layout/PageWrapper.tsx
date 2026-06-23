import { ReactNode } from 'react'

interface PageWrapperProps {
  children: ReactNode
  className?: string
  noPadding?: boolean
}

export function PageWrapper({ children, className = '', noPadding = false }: PageWrapperProps) {
  return (
    <main className={`page-scroll ${noPadding ? '' : 'page-content'} ${className}`}>
      {children}
    </main>
  )
}
