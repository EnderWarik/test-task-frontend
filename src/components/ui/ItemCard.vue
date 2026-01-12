<template>
  <div :class="[$style.itemCard, { [$style.selected]: selected, [$style.small]: small }]" @click="$emit('click')">
    <span>{{ item.name }}</span>
  </div>
</template>

<script setup lang="ts">
import type { Item } from '@/types/item'

defineProps<{
  item: Item
  selected?: boolean
  small?: boolean
}>()

defineEmits<{
  click: []
}>()
</script>

<style module>
.itemCard {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  padding: 8px;
  border: 2px solid #333;
  cursor: pointer;
  user-select: none;
  box-sizing: border-box;
  font-size: 14px;
  text-align: center;
}

.small {
  width: 60px;
  height: 60px;
  font-size: 12px;
}

.selected {
  background-color: #e0e0e0;
  border-color: #000;
}

.itemCard:hover {
  background-color: #f5f5f5;
}
</style>
