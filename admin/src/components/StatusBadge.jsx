import React from 'react'

const styles = {
  cancelled: 'bg-error-light text-error',
  completed: 'bg-success-light text-success',
  pending: 'bg-warning-light text-warning',
  paid: 'bg-primary-50 text-primary',
}

const labels = {
  cancelled: 'Cancelled',
  completed: 'Completed',
  pending: 'Pending',
  paid: 'Paid',
}

const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center px-2.5 py-1 rounded-button text-small font-medium ${styles[status] || styles.pending}`}>
    {labels[status] || status}
  </span>
)

export const getAppointmentStatus = (item) => {
  if (item.cancelled) return 'cancelled'
  if (item.isCompleted) return 'completed'
  return 'pending'
}

export default StatusBadge
