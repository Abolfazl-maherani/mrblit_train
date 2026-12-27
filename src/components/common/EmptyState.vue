<script setup lang="ts">
 type Props = {
    title?:string
    message?: string
 }
 withDefaults(defineProps<Props>(), {
    title: 'آیتمی یافت نشد',
    message: 'آیتمی یافت نشد'
 })
</script>
<template>
  <div class="flex h-full flex-col items-center justify-center px-4 py-8 text-center">
    <img
      src="@/assets/images/noResults.webp"
      alt="Empty State"
      class="h-52 w-52"
    >
    <h2 class="text-2xl font-bold text-base-content">
      {{ title }}
    </h2>
    <p class="text-base-content/70">
      {{ message }}
    </p>
  </div>
</template>