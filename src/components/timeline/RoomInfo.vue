<script setup lang="ts">
import type { Room } from '../../types'
import { toPersianDigits } from '../../utils'

defineProps<{ room: Room }>()
</script>

<template>
  <div class="room-info">
    <div class="room-number">{{ toPersianDigits(room.number) }}</div>
    <div class="room-config">
      <strong>{{ room.bedConfiguration }}</strong>
      <span>{{ room.bathroom }} · {{ toPersianDigits(room.beds) }} تخت</span>
    </div>
  </div>
</template>
