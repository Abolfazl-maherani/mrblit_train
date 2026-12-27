<script setup lang="ts">
import { ChevronDown } from '@lucide/vue';

type Props = {
    label: string,
    items: Array<{
        label: string,
        href: string,
    }>
}
 defineProps<Props>()
</script>

<template>
  <div class="dropdown  dropdown-hover dropdown-start">
    <div
      tabindex="0"
      role="button"
      class="btn btn-ghost text-current  shadow-none outline-none border-none"
    >
      {{ label }}
      <ChevronDown
        size="16"
      />
    </div>
    <ul
      tabindex="0"
      class="dropdown-content menu bg-base-100 text-base-content rounded-box z-[1] w-52 p-2 shadow"
    >
      <li
        v-for="(item,index) in items"
        :key="index"
      >
        <RouterLink :to="item.href">{{ item.label }}</RouterLink>
      </li>
    </ul>
  </div>
</template>