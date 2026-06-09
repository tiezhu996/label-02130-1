export const ORDER_STATUS = {
  COMPLETED: 'completed',
  PENDING: 'pending'
}

export const ORDER_STATUS_CONFIG = {
  [ORDER_STATUS.COMPLETED]: {
    label: '已完成',
    color: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)'
  },
  [ORDER_STATUS.PENDING]: {
    label: '待处理',
    color: '#f59e0b',
    backgroundColor: 'rgba(245, 158, 11, 0.1)'
  }
}

export function getOrderStatusConfig(status) {
  return ORDER_STATUS_CONFIG[status] || {
    label: status || '未知',
    color: '#475569',
    backgroundColor: '#e2e8f0'
  }
}

export function getOrderStatusLabel(status) {
  return getOrderStatusConfig(status).label
}

export function getOrderStatusStyle(status) {
  const config = getOrderStatusConfig(status)
  return {
    color: config.color,
    backgroundColor: config.backgroundColor
  }
}
