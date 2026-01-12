<template>
  <div :class="$style.selectionPage">
    <div :class="$style.topSection">
      <UserSelectionPanel />
      <AvailableSelectionPanel />
    </div>
    <div :class="$style.bottomSection">
      <UserItemsPanel />
      <AvailableItemsPanel />
    </div>
  </div>
</template>

<script setup lang="ts">
import UserSelectionPanel from './components/UserSelectionPanel.vue'
import AvailableSelectionPanel from './components/AvailableSelectionPanel.vue'
import UserItemsPanel from './components/UserItemsPanel.vue'
import AvailableItemsPanel from './components/AvailableItemsPanel.vue'
</script>

<style module>
.selectionPage {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
}

.topSection {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.bottomSection {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.bottomSection > * {
  flex: 1 1 300px;
}
</style>
