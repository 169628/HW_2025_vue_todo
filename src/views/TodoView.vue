<script setup>
import { computed, ref } from 'vue'

import TodoFalseItem from '../components/TodoFalseItem.vue'
import TodoTrueItem from '../components/TodoTrueItem.vue'

const list = ref([])
const newList = ref('')
let id = 1
const addList = () => {
  list.value.push({
    id,
    createTime: new Date(),
    content: newList.value,
    status: false,
  })
  id++
  newList.value = ''
}
const filterStatus = ref('all')
const deleteTodo = (item) => {
  list.value = list.value.filter((i) => i.id != item.id)
}
const changeStatus = (item) => {
  list.value.forEach((i) => {
    if (i.id == item.id) {
      i.status = item.status
    }
  })
}
const filterTodo = computed(() => {
  switch (filterStatus.value) {
    case 'all':
      return list.value
    case 'pending':
      return list.value.filter((i) => i.status == false)
    case 'done':
      return list.value.filter((i) => i.status == true)
  }
})
const pendingTodo = computed(() => {
  return list.value.filter((i) => i.status == false)
})
</script>
<template>
  <section>
    <!-- navbar -->
    <div class="hidden lg:flex justify-between container mt-4 mx-auto">
      <img
        src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/logo.png"
        class="max-w-[242px]"
        alt=""
        srcset=""
      />
      <div class="flex items-center">
        <p class="text-base font-noto font-bold me-6">王小明的代辦</p>
        <a href="#"><p class="text-sm font-noto">登出</p></a>
      </div>
    </div>
    <!-- todo list -->
    <div class="container mx-auto flex justify-center">
      <div class="w-[311px] lg:w-[500px] mt-4 lg:mt-12">
        <!-- 手機版 navbar -->
        <div class="flex lg:hidden justify-between items-center">
          <img
            src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/logo.png"
            class="max-w-[242px]"
            alt=""
            srcset=""
          />
          <a href="#"><p class="text-sm font-noto">登出</p></a>
        </div>
        <!-- input bar -->
        <div class="relative mt-4">
          <input
            type="text"
            class="py-3 px-4 w-full bg-white rounded-[10px] text-default font-noto text-base"
            placeholder="新增待辦事項"
            name=""
            id=""
            v-model="newList"
          />
          <button
            @click="addList"
            type="button"
            class="bg-text text-xl text-white px-[10px] py-[7px] w-[40px] rounded-[10px] absolute top-1 right-1 cursor-pointer"
          >
            <i class="fa fa-plus"></i>
          </button>
        </div>
        <!-- 如果無資料 -->
        <p v-if="!list.length" class="text-center mt-4">目前尚無待辦事項</p>
        <!-- 如果有資料 -->
        <div v-else class="bg-white rounded-[10px] font-noto mt-4">
          <!-- 切換狀態 -->
          <div class="flex font-bold">
            <a
              href="#"
              @click.prevent="filterStatus = 'all'"
              :class="filterStatus == 'all' ? 'status-active' : 'status-default'"
              >全部</a
            >
            <a
              href="#"
              @click.prevent="filterStatus = 'pending'"
              :class="filterStatus == 'pending' ? 'status-active' : 'status-default'"
              >待完成</a
            >
            <a
              href="#"
              @click.prevent="filterStatus = 'done'"
              :class="filterStatus == 'done' ? 'status-active' : 'status-default'"
              >已完成</a
            >
          </div>
          <!-- list -->
          <div>
            <div v-for="item in filterTodo" :key="item.id">
              <!-- 這邊因為我不是用 checkbox 是用 icon 做，然後沒辦法合在一個元件中，所以分開成 2 個元件 -->
              <TodoFalseItem
                v-if="!item.status"
                :item="item"
                @emit-delete="deleteTodo"
                @emit-status="changeStatus"
              />
              <TodoTrueItem
                v-else
                :item="item"
                @emit-delete="deleteTodo"
                @emit-status="changeStatus"
              />
            </div>
            <!-- 總 total -->
            <div class="py-6 px-4">
              <p class="text-sm text-text">{{ pendingTodo.length }} 個未完成項目</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
