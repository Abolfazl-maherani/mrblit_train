<script setup lang="ts">
import TheFooter from '@/components/layouts/TheFooter.vue';
import TheHeading from '@/components/layouts/TheHeading.vue';


</script>

<template>
  <div>
    <TheHeading />
    <main class="py-4">
      <RouterView />
    </main>
    <TheFooter />
  </div>
</template>
