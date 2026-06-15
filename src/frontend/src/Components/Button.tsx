import React from 'react'

function Button({ children, className }: { children: React.ReactElement; className?: string }) {
  return (
    <div>
        <button className={`btn-primary ${className || ''}`}>{children}</button>
    </div>
  )
}

export default Button