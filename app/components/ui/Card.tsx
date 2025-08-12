
'use client'

import { ReactNode } from 'react'
import { clsx } from 'clsx'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div 
      className={clsx(
        'card',
        onClick && 'cursor-pointer hover:shadow-lg transition-shadow duration-200',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
