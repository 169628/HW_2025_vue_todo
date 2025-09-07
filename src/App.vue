<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <!-- <RouterLink to="/">Home</RouterLink> | <RouterLink to="/register">註冊</RouterLink> |
        <RouterLink to="/todo">Todo List</RouterLink> -->
      </nav>
    </div>
  </header>

  <RouterView />
</template>
