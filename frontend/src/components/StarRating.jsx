import React, { useState } from 'react'

const StarRating = ({ value = 0, onChange, readOnly = false, size = 'md' }) => {
  const [hover, setHover] = useState(0)
  const sizeClass = size === 'sm' ? 'text-lg' : 'text-2xl'

  return (
    <div className={`flex gap-1 ${sizeClass}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange?.(star)}
          onMouseEnter={() => !readOnly && setHover(star)}
          onMouseLeave={() => !readOnly && setHover(0)}
          className={`transition-colors ${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
        >
          <span className={(hover || value) >= star ? 'text-secondary' : 'text-gray-300'}>
            ★
          </span>
        </button>
      ))}
    </div>
  )
}

export default StarRating
