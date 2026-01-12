<template>
  <div :class="$style.availableSelectionPanel">
    <div v-if="store.selectedAvailableItem" :class="$style.selectedItem">
      <ItemCard :item="store.selectedAvailableItem" :selected="false" :small="true" />
    </div>
    <div v-else :class="$style.placeholder">SELECTED ITEM</div>
  </div>
</template>

<script setup lang="ts">
import { useSelectionStore } from '@/stores/selection'
import ItemCard from '@/components/ui/ItemCard.vue'

const store = useSelectionStore()
</script>

<style module>
.availableSelectionPanel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border: 2px solid #333;
  min-height: 120px;
  min-width: 100px;
}

.placeholder {
  font-weight: bold;
  text-align: center;
  font-size: 14px;
}

.selectedItem {
  display: flex;
}
</style>
