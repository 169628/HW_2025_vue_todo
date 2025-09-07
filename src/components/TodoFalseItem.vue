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
  item.status = true
  emit('emit-status', item)
}
</script>
<template>
  <div class="pt-4 px-4">
    <div class="todo-item">
      <a href="#" class="todo-false-a" @click.prevent="changeStatus(props.item)"></a>
      <p class="todo-false-text">{{ props.item.content }}</p>
      <a href="#" class="ms-auto"
        ><span class="material-symbols-outlined todo-close" @click.prevent="deleteTodo(props.item)">
          close
        </span></a
      >
    </div>
  </div>
</template>
