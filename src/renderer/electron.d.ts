import type { ShoppingItem } from '../../src/types/recipe'

interface ElectronAPI {
  saveItem: (data: {
    category: string
    name: string
    quantity: string
    notes?: string
  }) => Promise<{ success: boolean; error?: string }>
  getItems: () => Promise<ShoppingItem[]>
  getItemDetails: (itemName: string) => Promise<{
    success: boolean
    quantity?: string
    category?: string
    notes?: string
    error?: string
  }>
  deleteItem: (itemName: string) => Promise<{ success: boolean; error?: string }>
}

declare global {
  interface Window {
    shoppingList: ElectronAPI
  }
}

export {}
