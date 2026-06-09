<script setup>
import { computed } from 'vue'
import { getStatusConfig } from '@/config/orderStatus'

const props = defineProps({
  status: {
    type: String,
    required: true
  }
})

const config = computed(() => getStatusConfig(props.status))
</script>

<template>
  <span
    class="order-status-badge"
    :style="{
      color: config.color,
      backgroundColor: config.bgColor
    }"
  >
    {{ config.label }}
  </span>
</template>

<style scoped>
.order-status-badge {
  padding: 4px 12px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  border-radius: 20px;
}
</style>
