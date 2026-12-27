<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

 type Props = {
    to?: string,
    
 }
 const props = defineProps<Props>()
 const isLink = computed(() => !!props.to)
</script>

<template>
  <Component
    :is="isLink ? RouterLink : 'button'"
    :to="to" 
    class="btn"
  >
    <slot />
  </component>
</template>