import React from 'react'

const Logo = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl sm:text-3xl',
    lg: 'text-4xl sm:text-5xl',
  }

  return (
    <span className={`font-display font-extrabold tracking-tight ${sizes[size]} ${className}`}>
      Med<span className="text-gradient-accent">Sot</span>
    </span>
  )
}

export default Logo
