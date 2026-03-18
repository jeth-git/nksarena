import React, { useState } from 'react'

interface tooltipProps {
    children: React.ReactNode,
    infoText: string
}
const Tooltip = ({children, infoText}: tooltipProps) => {
    const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div 
        className='relative  inline-block'
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      <div className={`absolute left-1/2 -translate-x-1/2 -top-[55px] w-[100px] bg-primary text-white text-sm opacity-0 ${showTooltip ? "opacity-100": ''}`}>
        {infoText}
        <div className='absolute left-[50%] -translate-x-[50%] w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-primary'></div>
      </div>
      
    </div>
  )
}

export default Tooltip
