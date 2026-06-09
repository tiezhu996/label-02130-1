<script setup>
import { computed } from 'vue'
import { getOrderStatusText, getOrderStatusClass } from '@/constants/orderStatus'

const props = defineProps({
  status: {
    type: String,
    required: true
  }
})

const statusText = computed(() => getOrderStatusText(props.status))
const statusClass = computed(() => getOrderStatusClass(props.status))
</script>

<template>
  <span class="order-status" :class="statusClass">
    {{ statusText }}
  </span>
</template>

<style scoped>
.order-status {
  padding: 4px 12px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  border-radius: 20px;
}

.status-completed {
  background: rgba(16, 185, 129, 0.1);
  color: var(--color-success);
}

.status-pending {
  background: rgba(245, 158, 11, 0.1);
  color: var(--color-warning);
}
</style>
