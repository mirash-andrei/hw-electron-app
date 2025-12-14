import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ShoppingItem } from '../types/recipe'

export const useShoppingListStore = defineStore('shoppingList', () => {
  const items = ref<ShoppingItem[]>([])
  const loading = ref(false)
  const selectedItem = ref<ShoppingItem | null>(null)
  const error = ref<string | null>(null)

  const itemsCount = computed(() => items.value.length)

  const loadItems = async (): Promise<void> => {
    loading.value = true
    error.value = null
    try {
      const loadedItems = await window.shoppingList.getItems()
      items.value = loadedItems
    } catch (err) {
      error.value = 'Ошибка загрузки списка покупок'
      console.error('❌ Ошибка загрузки списка покупок:', err)
    } finally {
      loading.value = false
    }
  }

  const saveItem = async (
    category: string,
    name: string,
    quantity: string,
    notes?: string
  ): Promise<boolean> => {
    loading.value = true
    try {
      const itemData: ShoppingItem = { category, name, quantity, notes }
      const result = await window.shoppingList.saveItem(itemData)
      if (result.success) {
        await loadItems()
        return true
      } else {
        error.value = result.error || 'Ошибка сохранения'
        return false
      }
    } catch (err) {
      error.value = 'Ошибка при сохранении товара'
      console.error('Ошибка:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  const deleteItem = async (itemName: string): Promise<void> => {
    loading.value = true
    try {
      const result = await window.shoppingList.deleteItem(itemName)
      if (result.success) {
        await loadItems()
      } else {
        error.value = result.error || 'Ошибка удаления'
      }
    } catch (err) {
      error.value = 'Ошибка при удалении товара'
      console.error('Ошибка удаления:', err)
    } finally {
      loading.value = false
    }
  }

  const viewItem = async (itemName: string): Promise<void> => {
    loading.value = true
    try {
      const item = items.value.find((i) => i.name === itemName)
      if (item) {
        selectedItem.value = item
      } else {
        const result = await window.shoppingList.getItemDetails(itemName)
        if (result.success && result.quantity) {
          selectedItem.value = {
            name: itemName,
            quantity: result.quantity,
            category: result.category || '',
            notes: result.notes
          }
        } else {
          error.value = result.error || 'Не удалось загрузить товар'
        }
      }
    } catch (err) {
      error.value = 'Ошибка при загрузке товара'
      console.error('Ошибка загрузки товара:', err)
    } finally {
      loading.value = false
    }
  }

  const clearError = (): void => {
    error.value = null
  }

  const clearSelectedItem = (): void => {
    selectedItem.value = null
  }

  return {
    items,
    loading,
    selectedItem,
    error,
    itemsCount,
    loadItems,
    saveItem,
    deleteItem,
    viewItem,
    clearError,
    clearSelectedItem
  }
})

