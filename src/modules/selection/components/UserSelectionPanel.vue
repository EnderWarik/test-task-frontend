<template>
  <div :class="$style.userSelectionPanel">
    <div :class="$style.selectedItems">
      <ItemCard v-for="item in store.selectedUserItems" :key="item.id" :item="item" :selected="false" :small="true" />
    </div>
    <div :class="$style.counter">selected: {{ store.selectedUserItems.length }} / {{ store.MAX_USER_SELECTION }}</div>
  </div>
</template>

<script setup lang="ts">
import { useSelectionStore } from '@/stores/selection'
import ItemCard from '@/components/ui/ItemCard.vue'

const store = useSelectionStore()
</script>

<style module>
.userSelectionPanel {
  display: flex;
  flex-direction: column;
  padding: 12px;
  border: 2px solid #333;
  min-height: 120px;
}

.selectedItems {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
  align-content: flex-start;
}

.counter {
  margin-top: 8px;
  font-size: 14px;
}
</style>
