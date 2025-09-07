<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})
const emit = defineEmits(['emit-delete', 'emit-status'])
const deleteTodo = (item) => {
  emit('emit-delete', item)
}
const changeStatus = (item) => {
  item.status = false
  emit('emit-status', item)
}
</script>
<template>
  <div class="pt-4 px-4">
    <div class="todo-item">
      <a href="#" @click.prevent="changeStatus(props.item)"
        ><span class="material-symbols-outlined todo-true-span"> check </span></a
      >
      <p class="todo-true-text">{{ props.item.content }}</p>
      <a href="#" class="ms-auto"
        ><span class="material-symbols-outlined todo-close" @click.prevent="deleteTodo(props.item)">
          close
        </span></a
      >
    </div>
  </div>
</template>
