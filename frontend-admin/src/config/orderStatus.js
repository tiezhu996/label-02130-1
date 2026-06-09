export const ORDER_STATUS = {
  COMPLETED: 'completed',
  PENDING: 'pending',
}

export const ORDER_STATUS_CONFIG = {
  [ORDER_STATUS.COMPLETED]: {
    label: '已完成',
    color: 'var(--color-success)',
    bgColor: 'rgba(16, 185, 129, 0.1)',
  },
  [ORDER_STATUS.PENDING]: {
    label: '待处理',
    color: 'var(--color-warning)',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
}

export function getStatusConfig(status) {
  return ORDER_STATUS_CONFIG[status] ?? ORDER_STATUS_CONFIG[ORDER_STATUS.COMPLETED]
}
