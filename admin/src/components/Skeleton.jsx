import React from 'react'

export const StatCardSkeleton = () => (
  <div className="card flex items-center gap-4 p-5 min-w-[200px] flex-1">
    <div className="skeleton w-14 h-14 rounded-card shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="skeleton h-6 w-16" />
      <div className="skeleton h-4 w-24" />
    </div>
  </div>
)

export const StatGridSkeleton = ({ count = 3 }) => (
  <div className="flex flex-wrap gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <StatCardSkeleton key={i} />
    ))}
  </div>
)

export const TableRowSkeleton = ({ cols = 7 }) => (
  <div className="grid items-center py-4 px-6 border-b border-neutral-100 gap-4"
    style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
  >
    {Array.from({ length: cols }).map((_, i) => (
      <div key={i} className="skeleton h-4 w-full max-w-[80px]" />
    ))}
  </div>
)

export const TableSkeleton = ({ rows = 5, cols = 7 }) => (
  <div className="card overflow-hidden">
    <div className="py-3 px-6 border-b border-neutral-100">
      <div className="skeleton h-4 w-32" />
    </div>
    {Array.from({ length: rows }).map((_, i) => (
      <TableRowSkeleton key={i} cols={cols} />
    ))}
  </div>
)

export const DoctorCardSkeleton = () => (
  <div className="card max-w-56 overflow-hidden">
    <div className="skeleton h-40 w-full rounded-none" />
    <div className="p-4 space-y-2">
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
      <div className="skeleton h-4 w-20 mt-2" />
    </div>
  </div>
)
