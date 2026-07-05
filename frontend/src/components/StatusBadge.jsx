import React from 'react'

const styles = {
  cancelled: 'bg-error-light text-error border border-error/20',
  completed: 'bg-success-light text-success border border-success/20',
  pending: 'bg-warning-light text-warning border border-warning/20',
  paid: 'bg-accent/15 text-accent border border-accent/25',
}

const labels = {
  cancelled: 'Cancelled',
  completed: 'Completed',
  pending: 'Pending',
  paid: 'Paid',
}

export const getAppointmentStatus = (item) => {
  if (item.cancelled) return 'cancelled'
  if (item.isCompleted) return 'completed'
  return 'pending'
}

const StatusBadge = ({ status }) => (
  <span className={`pill ${styles[status] || styles.pending}`}>
    {labels[status] || status}
  </span>
)

export default StatusBadge
