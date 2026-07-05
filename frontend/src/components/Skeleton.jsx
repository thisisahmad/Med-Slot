import React from 'react'

export const DoctorCardSkeleton = () => (
  <div className="glass-card overflow-hidden card">
    <div className="skeleton h-48 w-full rounded-none" />
    <div className="p-5 space-y-3">
      <div className="skeleton h-3 w-20 rounded-full" />
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
    </div>
  </div>
)

export const DoctorGridSkeleton = ({ count = 8 }) => (
  <div className="w-full grid grid-cols-auto gap-5 gap-y-8">
    {Array.from({ length: count }).map((_, i) => (
      <DoctorCardSkeleton key={i} />
    ))}
  </div>
)

export const TrustStatSkeleton = () => (
  <div className="flex flex-col items-center gap-2 p-4">
    <div className="skeleton h-8 w-16" />
    <div className="skeleton h-4 w-24" />
  </div>
)
