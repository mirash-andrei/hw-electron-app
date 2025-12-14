<script setup lang="ts">
import { useShoppingListStore } from '../../../stores/shoppingList'
import type { ShoppingItem } from '../../../types/recipe'

interface Props {
  item: ShoppingItem
}

defineProps<Props>()

const store = useShoppingListStore()

const handleClose = (): void => {
  store.clearSelectedItem()
}
</script>

<template>
  <div class="modal" @click="handleClose">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <div class="item-header">
          <div class="item-meta">
            <span class="item-category">{{ item.category }}</span>
          </div>
          <h2 class="item-title">{{ item.name }}</h2>
        </div>
        <button class="close-btn" @click="handleClose">&times;</button>
      </div>
      <div class="modal-body">
        <div class="item-content">
          <div class="item-detail">
            <strong>Количество:</strong>
            <span>{{ item.quantity }}</span>
          </div>
          <div v-if="item.notes" class="item-detail">
            <strong>Примечания:</strong>
            <p>{{ item.notes }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 0;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 25px;
  border-bottom: 1px solid #e9ecef;
  background: #f8f9fa;
}

.item-header {
  flex: 1;
  margin-right: 15px;
}

.item-meta {
  margin-bottom: 8px;
}

.item-category {
  display: inline-block;
  background: #28a745;
  color: white;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.item-title {
  margin: 0;
  color: #2c3e50;
  font-size: 24px;
  line-height: 1.2;
}

.close-btn {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #6c757d;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;
  flex-shrink: 0;
}

.close-btn:hover {
  background: #e9ecef;
  color: #495057;
}

.modal-body {
  padding: 25px;
  max-height: 60vh;
  overflow-y: auto;
}

.item-content {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
}

.item-detail {
  margin-bottom: 15px;
}

.item-detail strong {
  display: block;
  color: #495057;
  margin-bottom: 5px;
  font-size: 14px;
}

.item-detail span {
  color: #2c3e50;
  font-size: 16px;
}

.item-detail p {
  margin: 5px 0 0 0;
  color: #2c3e50;
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
}
</style>

