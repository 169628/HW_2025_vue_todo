<script setup></script>
<template>
  <section class="mt-12 lg:mt-22 container m-auto flex justify-center items-center lg:flex-row">
    <div class="hidden lg:block max-w-[386px] me-26">
      <a href="#">
        <img
          src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/logo.png"
          alt=""
        />
      </a>
      <img
        class="mt-4"
        src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/img.png"
        alt=""
      />
    </div>
    <div class="flex flex-col justify-center items-center">
      <a href="#" class="block lg:hidden max-w-[312px]">
        <img
          src="https://raw.githubusercontent.com/hexschool/2022-web-layout-training/main/todolist/logo.png"
          alt=""
        />
      </a>
      <div class="w-full text-center lg:text-left">
        <h2 class="font-noto text-2xl font-bold text-text mt-4">註冊帳號</h2>
      </div>
      <ul class="w-[304px] mt-8">
        <li class="login-input-group">
          <label for="email" class="login-label">Email</label>
          <input type="text" name="email" id="" placeholder="請輸入Email" class="login-input" />
          <p class="login-error">此欄位不可為空</p>
        </li>
        <li class="login-input-group mt-4">
          <label for="name" class="login-label">您的暱稱</label>
          <input type="text" name="name" id="" placeholder="請輸入暱稱" class="login-input" />
          <p class="login-error">此欄位不可為空</p>
        </li>
        <li class="login-input-group mt-4">
          <label for="password" class="login-label">密碼</label>
          <input type="text" name="password" id="" placeholder="請輸入密碼" class="login-input" />
          <p class="login-error">此欄位不可為空</p>
        </li>
        <li class="login-input-group mt-4">
          <label for="check" class="login-label">再次輸入密碼</label>
          <input type="text" name="check" id="" placeholder="請再次輸入密碼" class="login-input" />
          <p class="login-error">此欄位不可為空</p>
        </li>
      </ul>

      <button type="button" class="login-btn mt-7">註冊帳號</button>
      <a href="#" class="login-link mt-6">登入</a>
    </div>
  </section>
</template>
