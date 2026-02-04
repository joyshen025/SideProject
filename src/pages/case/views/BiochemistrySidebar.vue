<template>
  <aside class="schedule-side">
    <q-list class="schedule-side__list" padding>
      <q-item
        v-for="item in items"
        :key="item.key"
        clickable
        v-ripple
        :active="item.key === modelValue"
        active-class="schedule-side__item--active"
        class="schedule-side__item"
        @click="onSelect(item.key)"
      >
        <q-item-section class="schedule-side__text">
          {{ item.label }}
        </q-item-section>
      </q-item>
    </q-list>
  </aside>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const props = defineProps({
  modelValue: { type: String, default: '' },

  // items: [{ key, label }]
  items: {
    type: Array,
    default: () => [
      { key: 'biochem_access', label: '血管通路' },
      { key: 'biochem_dialysis_rx', label: '透析處方' },
      { key: 'biochem_bp', label: '血壓測量' },
      { key: 'biochem_adequacy', label: '透析充分性' },
      { key: 'biochem_anticoagulant', label: '抗凝劑' },
      { key: 'biochem_dry_weight', label: '干體重' },
      { key: 'biochem_other_mode', label: '合用其他透析模式' },
    ],
  },
})

const emit = defineEmits(['update:modelValue', 'select'])

const getFirstKey = () => props.items?.[0]?.key || ''

const setDefaultToFirst = () => {
  const firstKey = getFirstKey()
  if (firstKey && props.modelValue !== firstKey) {
    emit('update:modelValue', firstKey)
    emit('select', firstKey)
  }
}

const onSelect = (key) => {
  emit('update:modelValue', key)
  emit('select', key)
}

// ✅ 切路由時預設第一筆（回傳父層）
watch(
  () => route.name,
  () => {
    setDefaultToFirst()
  },
  { immediate: true },
)

// ✅ items 若是之後才載入/改變，也補預設
watch(
  () => props.items,
  () => {
    if (!props.modelValue) setDefaultToFirst()
  },
  { deep: true },
)
</script>

<style scoped>
/* 跟你 CaseInfoSidebar 統一 */
.schedule-side {
  width: 240px;
  min-width: 240px;
  height: 100%;
  border-right: 1px solid #d9d9d9;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.schedule-side__list {
  padding-top: 0px;
  margin-bottom: 10px;
}

/* item */
.schedule-side__item {
  border-radius: 0;
  min-height: 52px;
}

.schedule-side__text {
  color: #333;
  font-size: 22px;
}

/* active */
.schedule-side__item--active {
  background: #f7e7b2;
}

.schedule-side__item--active .schedule-side__text {
  font-weight: 700;
}
</style>
