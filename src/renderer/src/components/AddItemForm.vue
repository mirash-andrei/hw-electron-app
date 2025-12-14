<script setup lang="ts">
import { useShoppingListStore } from '../../../stores/shoppingList'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'

const store = useShoppingListStore()
const { loading } = storeToRefs(store)
const { saveItem } = store

const categories = [
  'овощи и фрукты',
  'мясо и рыба',
  'молочные продукты',
  'хлеб и выпечка',
  'бакалея',
  'напитки',
  'сладости',
  'бытовая химия',
  'прочее'
]

const category = ref('')
const name = ref('')
const quantity = ref('')
const notes = ref('')

const isFormValid = computed(() => {
  return (
    name.value.trim().length > 0 &&
    quantity.value.trim().length > 0 &&
    category.value.length > 0
  )
})

const handleSave = async (): Promise<void> => {
  if (!isFormValid.value) return

  const success = await saveItem(
    category.value,
    name.value.trim(),
    quantity.value.trim(),
    notes.value.trim() || undefined
  )

  if (success) {
    clearForm()
  }
}

const clearForm = (): void => {
  name.value = ''
  quantity.value = ''
  category.value = ''
  notes.value = ''
}
</script>

<template>
  <section class="add-item">
    <h2>Добавить товар в список</h2>
    <div class="input-group">
      <label class="label" for="category-select">Выберите категорию:</label>
      <select v-model="category" name="category" id="category-select" :disabled="loading">
        <option value="">-- Выберите категорию --</option>
        <option v-for="categoryItem in categories" :key="categoryItem" :value="categoryItem">
          {{ categoryItem }}
        </option>
      </select>
      <input
        v-model="name"
        type="text"
        placeholder="Название товара"
        class="input"
        :disabled="loading"
      />
      <input
        v-model="quantity"
        type="text"
        placeholder="Количество (например: 1 кг, 2 шт, 500 г)"
        class="input"
        :disabled="loading"
      />
      <textarea
        v-model="notes"
        placeholder="Примечания (необязательно)..."
        class="textarea"
        rows="3"
        :disabled="loading"
      ></textarea>
      <div class="form-actions">
        <button :disabled="!isFormValid || loading" class="btn btn-primary" @click="handleSave">
          <span v-if="loading">Сохранение...</span>
          <span v-else>Добавить товар</span>
        </button>
        <button class="btn btn-secondary" @click="clearForm" :disabled="loading">Очистить</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.add-item {
  width: 70vw;
  min-width: 300px;
  max-width: 500px;
  background: #f8f9fa;
  padding: 25px;
  border-radius: 12px;
  border: 1px solid #e9ecef;
}

.add-item h2 {
  margin-top: 0;
  color: #495057;
  border-bottom: 1px solid #dee2e6;
  padding-bottom: 10px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 500px;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.input,
.textarea {
  padding: 12px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s;
  font-family: inherit;
}

.input:focus,
.textarea:focus {
  outline: none;
  border-color: #28a745;
}

.textarea {
  resize: vertical;
  min-height: 80px;
}

.btn {
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  font-family: inherit;
}

.btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn-primary {
  background: #28a745;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #218838;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background: #545b62;
}

.label {
  color: #495057;
}
</style>

