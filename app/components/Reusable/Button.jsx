import Link from 'next/link'
import React from 'react'

const Button = ({ borderButton, filledButton, title, type, onClick, href, classes }) => {
  return (
    href ? (
      <Link
        href={href}
        className={`${classes} text-white text-sm uppercase font-bold cursor-pointer transition-colors py-2 px-3 rounded-md 
          ${!borderButton && !filledButton && 'bg-gradient-to-r from-green-400 via-green-500 to-yellow-400 bg-clip-text text-transparent hover:opacity-80'} 
          ${borderButton && 'border border-transparent bg-gradient-to-r from-green-400 via-green-500 to-yellow-400 bg-clip-border text-white'} 
          ${filledButton && 'bg-gradient-to-br from-green-400 via-green-500 to-yellow-400 text-white hover:opacity-90'}
        `}
      >
        {title}
      </Link>
    ) : (
      <button
        className={`text-white text-sm uppercase font-bold cursor-pointer transition-colors py-2 px-3 rounded-md 
          ${!borderButton && !filledButton && 'bg-gradient-to-r from-green-400 via-green-500 to-yellow-400 bg-clip-text text-transparent hover:opacity-80'} 
          ${borderButton && 'border border-transparent bg-gradient-to-r from-green-400 via-green-500 to-yellow-400 bg-clip-border text-white'} 
          ${filledButton && 'bg-gradient-to-br from-green-400 via-green-500 to-yellow-400 text-white hover:opacity-90'}
        `}
        type={type}
        onClick={onClick}
      >
        {title}
      </button>
    )
  )
}

export default Button
