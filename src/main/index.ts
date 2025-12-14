import * as fs from 'fs'
import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'

let mainWindow: BrowserWindow | null = null

const shoppingListDir = join(app.getPath('userData'), 'shoppingList')

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 600,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  mainWindow.on('ready-to-show', () => {
    if (!mainWindow) return
    mainWindow.show()
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

ipcMain.handle('save-item', async (_, { category, name, quantity, notes }) => {
  try {
    await fs.promises.mkdir(shoppingListDir, { recursive: true })
    const fileName = name.replace(/[^a-z0-9а-яё]/gi, '_').toLowerCase() + '.json'
    const filePath = join(shoppingListDir, fileName)

    const itemData = {
      category,
      name,
      quantity,
      notes,
      createdAt: new Date().toISOString()
    }

    await fs.promises.writeFile(filePath, JSON.stringify(itemData, null, 2), 'utf8')
    return { success: true }
  } catch (error) {
    console.error('Ошибка сохранения:', error)
    return { success: false, error: error }
  }
})

ipcMain.handle('get-items', async () => {
  try {
    await fs.promises.mkdir(shoppingListDir, { recursive: true })
    const files = await fs.promises.readdir(shoppingListDir)

    const items: Array<{
      name: string
      category: string
      quantity: string
      notes?: string
    }> = []

    for (const file of files) {
      if (file.endsWith('.json')) {
        try {
          const filePath = join(shoppingListDir, file)
          const content = await fs.promises.readFile(filePath, 'utf8')
          const itemData = JSON.parse(content)

          items.push({
            name: itemData.name,
            category: itemData.category,
            quantity: itemData.quantity,
            notes: itemData.notes
          })
        } catch (err) {
          console.error(`❌ main: error reading file ${file}:`, err)
        }
      }
    }
    return items
  } catch (error) {
    console.error('❌ main: get-items error:', error)
    return []
  }
})

ipcMain.handle('get-item-details', async (_, itemName) => {
  try {
    const fileName = itemName.replace(/[^a-z0-9а-яё]/gi, '_').toLowerCase() + '.json'
    const filePath = join(shoppingListDir, fileName)
    const content = await fs.promises.readFile(filePath, 'utf8')
    const item = JSON.parse(content)
    return {
      success: true,
      quantity: item.quantity,
      category: item.category,
      notes: item.notes
    }
  } catch (error) {
    console.error('Ошибка чтения товара:', error)
    return { success: false, error: error }
  }
})

ipcMain.handle('delete-item', async (_, itemName) => {
  try {
    const fileName = itemName.replace(/[^a-z0-9а-яё]/gi, '_').toLowerCase() + '.json'
    const filePath = join(shoppingListDir, fileName)
    await fs.promises.rm(filePath, { force: true })
    return { success: true }
  } catch (error) {
    console.error('Ошибка удаления товара:', error)
    return { success: false, error: (error as Error).message }
  }
})

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron.shopping-list-app')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
