<script setup lang="ts">
import {
  CalendarDays,
  CreditCard,
  Hotel,
  Settings2,
  UsersRound,
} from 'lucide-vue-next'
</script>

<template>
  <header class="topbar sticky top-0 z-30">
    <div class="brand">
      <div class="brand-mark"><Hotel :size="22" /></div>
      <div>
        <strong>هتل رزرو</strong>
        <span>مدیریت اقامت</span>
      </div>
    </div>
    <nav class="topnav" aria-label="ناوبری اصلی">
      <button class="nav-item active">
        <CalendarDays :size="18" /> برنامه اتاق‌ها
      </button>
      <button class="nav-item"><UsersRound :size="18" /> میهمانان</button>
      <button class="nav-item"><CreditCard :size="18" /> پرداخت‌ها</button>
    </nav>
    <div class="topbar-actions">
      <button class="icon-button" title="تنظیمات">
        <Settings2 :size="19" />
      </button>
      <div class="profile">
        <span>مدیر هتل</span>
        <div class="avatar">م</div>
      </div>
    </div>
  </header>
</template>
