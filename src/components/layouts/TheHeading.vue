<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue';
import DropDownItem from '@/components/common/DropDownItem.vue';

const MOCK_MENU_ITEMS = [
  {
    label: 'آیتم 1',
    href: '#',
  },
  {
    label: 'آیتم 2',
    href: '#',
  },
]
</script>
<template>
  <header class="bg-primary text-primary-content">
    <div class="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 py-2">
      <div class="flex min-w-0 flex-col gap-1">
        <b class="text-2xl font-bold">مِستربلیط</b>
        <span class="text-xs font-thin">بلیط هواپیما و رزرو هتل</span>
      </div>

      <nav class="hidden min-w-0 flex-1 items-center justify-between md:flex">
        <DropDownItem
          class="ms-10"
          label="خدمات سفر"
          :items="MOCK_MENU_ITEMS"
        />
        <div class="ms-auto flex items-center">
          <ul class="me-5 flex items-center gap-2">
            <DropDownItem
              label="راهکارهای سازمانی"
              :items="MOCK_MENU_ITEMS"
            />
            <DropDownItem
              label="پشتیبانی 24/7"
              :items="MOCK_MENU_ITEMS"
            />
            <BaseButton
              to="#"
              class="btn-ghost"
            >
              پیگیری خرید کنسلی
            </BaseButton>
          </ul>
          <BaseButton
            to="#"
            class="btn-outline text-base-100"
          >
            ورود و ثبت نام
          </BaseButton>
        </div>
      </nav>
    </div>
  </header>
</template>
