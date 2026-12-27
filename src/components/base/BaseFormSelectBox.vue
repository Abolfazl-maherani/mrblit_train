<script setup lang="ts">
import { computed, ref } from 'vue';

type OptionValue = string | number;
type ModelValue = OptionValue | null | undefined;
type Option = OptionValue | Record<string, OptionValue>;

interface Props {
    placeholder?: string,
    hasSearchable?: boolean,
    keyLabel?: string,
    keyValue?: string,
    options: Record<string, OptionValue>[] | OptionValue[];
}
const modelValue = defineModel<ModelValue>('modelValue');
const props = withDefaults(defineProps<Props>(), {
    placeholder: 'انتخاب کنید',
    hasSearchable: false,
    keyLabel: 'label',
    keyValue: 'value',
});
const emits = defineEmits(['searchInput'])

const inputRef = ref<HTMLInputElement | null>(null);


const searchText = ref<string | null>(null);
const handleSearchInput = (event: Event) => {
    if (event.target instanceof HTMLInputElement) {
        searchText.value = event.target.value;
        emits('searchInput', event.target.value);
    }
}

const clearSearch = () => {
    searchText.value = null;
    emits('searchInput', '');
}


const getLabel = (option: Option) => {
    if (option && typeof option === 'object') {
        return option[props.keyLabel];
    }
    return option;
}

const hasOptions = computed(() => props.options.length > 0);

const getValue = (option: Option) => {
    if (option && typeof option === 'object') {
        return option[props.keyValue];
    }
    return option;
}

const selectedOption = computed(() => {
    if (modelValue.value === null || modelValue.value === undefined) {
        return undefined;
    }

    return props.options.find((option) => getValue(option) === modelValue.value);
});

const isSelected = (option: Option) => {
    return selectedOption.value !== undefined && getValue(option) === getValue(selectedOption.value);
};

const selectedLabel = computed(() => {
    if (selectedOption.value === undefined) {
        return '';
    }

    const label = getLabel(selectedOption.value);
    return label === undefined ? '' : String(label);
});

const inputValue = computed(() => {
    if (props.hasSearchable && searchText.value !== null) {
        return searchText.value;
    }

    return selectedLabel.value;
});
 
const handleOptionClick = (option: Option) => {
    modelValue.value = getValue(option);
    clearSearch();
    inputRef.value?.blur();
}

const handleBlur = () => {
    clearSearch();
}


</script>

<template>
  <div class="dropdown w-full">
    <label class="input flex w-full items-center gap-2 bg-base-200">
      <slot name="prepend" />
      <input
        ref="inputRef"
        :value="inputValue"
        tabindex="0"
        :readonly="!hasSearchable"
        type="text"
        :placeholder="placeholder"
        class="grow"
        @input="handleSearchInput"
        @blur="handleBlur"
      >
      <slot name="append" />
    </label>
    <ul
      tabindex="0"
      class="dropdown-content menu bg-base-100 rounded-box z-[1] w-full p-2 shadow"
    >
      <template v-if="hasOptions">
        <li
          v-for="option in options"
          :key="String(getValue(option) ?? getLabel(option))"
          class="cursor-pointer "
          @mousedown.prevent
          @click="handleOptionClick(option)"
        >
          <span
            class="hover:bg-primary/10 hover:text-primary"
            :class="{ 'bg-primary/10 text-primary': isSelected(option) }"
          >
            {{ getLabel(option) }}
          </span>
        </li>
      </template>
      <template v-else>
        <li class="text-center  pointer-events-none ">
          <span class="text-base-content  !bg-transparent">نتیجه ای یافت نشد</span>
        </li>
      </template>
    </ul>
  </div>
</template>
