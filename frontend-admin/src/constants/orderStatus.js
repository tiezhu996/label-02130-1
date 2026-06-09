// 订单状态展示配置：新增状态时只需在此集中维护
export const ORDER_STATUS = {
  COMPLETED: 'completed'
}

const ORDER_STATUS_CONFIG = {
  [ORDER_STATUS.COMPLETED]: {
    text: '已完成',
    color: 'var(--color-success)',
    background: 'rgba(16, 185, 129, 0.1)'
  }
}

const FALLBACK_STATUS_CONFIG = {
  text: '未知状态',
  color: 'var(--text-secondary)',
  background: 'var(--bg-section)'
}

export function getOrderStatusConfig(status) {
  return ORDER_STATUS_CONFIG[status] || FALLBACK_STATUS_CONFIG
}
