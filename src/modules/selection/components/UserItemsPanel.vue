<template>
  <div :class="$style.userItemsPanel">
    <ItemGrid :items="store.userItems" :is-selected="store.isUserItemSelected" @select="store.toggleUserItem" />
  </div>
</template>

<script setup lang="ts">
import { useSelectionStore } from '@/stores/selection'
import ItemGrid from '@/components/ui/ItemGrid.vue'

const store = useSelectionStore()
</script>

<style module>
.userItemsPanel {
  border: 2px solid #333;
  min-height: 120px;
}
</style>
