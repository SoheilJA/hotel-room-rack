<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import { X } from 'lucide-vue-next'

const props = defineProps<{
  open: boolean
  title: string
}>()

const emit = defineEmits<{ close: [] }>()

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open) emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open) window.addEventListener('keydown', handleKeydown)
    else window.removeEventListener('keydown', handleKeydown)
  },
  { immediate: true },
)

onMounted(() => {
  if (props.open) window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="drawer-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      @click.self="emit('close')"
    >
      <section
        class="drawer w-full max-w-[960px] max-h-[calc(100vh-2rem)]"
        aria-modal="true"
        role="dialog"
        :aria-label="title"
      >
        <header class="drawer-head">
          <slot name="header" />
          <button class="icon-button" aria-label="بستن" @click="emit('close')">
            <X :size="21" />
          </button>
        </header>
        <slot />
      </section>
    </div>
  </Teleport>
</template>
