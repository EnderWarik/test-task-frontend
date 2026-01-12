import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Item } from '@/types/item'

const MAX_USER_SELECTION = 6

export const useSelectionStore = defineStore('selection', () => {
  const userItems = ref<Item[]>([
    { id: 1, name: 'Shoes 1' },
    { id: 2, name: 'Shoes 2' },
    { id: 3, name: 'Shoes 3' },
    { id: 4, name: 'Shoes 4' },
    { id: 5, name: 'T-shirt 1' },
    { id: 6, name: 'T-shirt 2' },
    { id: 7, name: 'T-shirt 3' },
    { id: 8, name: 'T-shirt 4' },
  ])

  const availableItems = ref<Item[]>([
    { id: 11, name: 'Jacket 1' },
    { id: 12, name: 'Jacket 2' },
    { id: 13, name: 'Jacket 3' },
    { id: 14, name: 'Jacket 4' },
    { id: 15, name: 'Hoodie 1' },
    { id: 16, name: 'Hoodie 2' },
    { id: 17, name: 'Hoodie 3' },
    { id: 18, name: 'Hoodie 4' },
  ])

  const selectedUserItems = ref<Item[]>([])
  const selectedAvailableItem = ref<Item | null>(null)

  const canSelectMore = computed(() => selectedUserItems.value.length < MAX_USER_SELECTION)

  function isUserItemSelected(id: number): boolean {
    return selectedUserItems.value.some((item) => item.id === id)
  }

  function toggleUserItem(item: Item): void {
    const index = selectedUserItems.value.findIndex((i) => i.id === item.id)
    if (index !== -1) {
      selectedUserItems.value.splice(index, 1)
    } else if (canSelectMore.value) {
      selectedUserItems.value.push(item)
    }
  }

  function selectAvailableItem(item: Item): void {
    selectedAvailableItem.value = item
  }

  function isAvailableItemSelected(id: number): boolean {
    return selectedAvailableItem.value?.id === id
  }

  return {
    userItems,
    availableItems,
    selectedUserItems,
    selectedAvailableItem,
    canSelectMore,
    isUserItemSelected,
    toggleUserItem,
    selectAvailableItem,
    isAvailableItemSelected,
    MAX_USER_SELECTION,
  }
})
