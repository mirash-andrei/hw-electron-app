import { contextBridge, ipcRenderer } from 'electron'

const shoppingList = {
  saveItem: (data: {
    category: string
    name: string
    quantity: string
    notes?: string
  }) => ipcRenderer.invoke('save-item', data),
  getItems: () => ipcRenderer.invoke('get-items'),
  getItemDetails: (itemName: string) =>
    ipcRenderer.invoke('get-item-details', itemName) as Promise<{
      success: boolean
      quantity?: string
      category?: string
      notes?: string
      error?: string
    }>,
  deleteItem: (itemName: string) => ipcRenderer.invoke('delete-item', itemName)
}

contextBridge.exposeInMainWorld('shoppingList', shoppingList)
