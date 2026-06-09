export const ORDER_STATUS = {
  COMPLETED: 'completed',
  PENDING: 'pending'
}

export const ORDER_STATUS_CONFIG = {
  [ORDER_STATUS.COMPLETED]: {
    text: '已完成',
    class: 'status-completed'
  },
  [ORDER_STATUS.PENDING]: {
    text: '待处理',
    class: 'status-pending'
  }
}

export function getOrderStatusConfig(status) {
  return ORDER_STATUS_CONFIG[status] || ORDER_STATUS_CONFIG[ORDER_STATUS.COMPLETED]
}

export function getOrderStatusText(status) {
  return getOrderStatusConfig(status).text
}

export function getOrderStatusClass(status) {
  return getOrderStatusConfig(status).class
}
