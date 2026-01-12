<template>
  <div :class="$style.itemGrid">
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      :selected="isSelected(item.id)"
      :small="small"
      @click="$emit('select', item)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Item } from '@/types/item'
import ItemCard from './ItemCard.vue'

defineProps<{
  items: Item[]
  isSelected: (id: number) => boolean
  small?: boolean
}>()

defineEmits<{
  select: [item: Item]
}>()
</script>

<style module>
.itemGrid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px;
  justify-content: center;
}
</style>
