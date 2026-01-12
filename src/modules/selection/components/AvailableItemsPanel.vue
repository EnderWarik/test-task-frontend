<template>
  <div :class="$style.availableItemsPanel">
    <ItemGrid
      :items="store.availableItems"
      :is-selected="store.isAvailableItemSelected"
      @select="store.selectAvailableItem"
    />
  </div>
</template>

<script setup lang="ts">
import { useSelectionStore } from '@/stores/selection'
import ItemGrid from '@/components/ui/ItemGrid.vue'

const store = useSelectionStore()
</script>

<style module>
.availableItemsPanel {
  border: 2px solid #333;
  min-height: 120px;
}
</style>
