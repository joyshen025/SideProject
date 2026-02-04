<template>
  <aside class="schedule-side">
    <q-list class="schedule-side__list" padding>
      <q-item
        v-for="item in items"
        :key="item.key"
        clickable
        v-ripple
        :active="item.key === activeKey"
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
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const props = defineProps({
  items: {
    type: Array,
    default: () => [
      { key: 'week', label: '本周排班' },
      { key: 'two_week', label: '雙週預約排班' },
      { key: 'two_week_print', label: '雙週預約排班列印' },
      { key: 'fixed', label: '固定排班' },
      { key: 'search', label: '排班查詢' },
    ],
  },
})

const emit = defineEmits(['select'])

const activeKey = ref('')

const setDefaultToFirst = () => {
  const firstKey = props.items?.[0]?.key || ''
  if (!firstKey) return

  activeKey.value = firstKey
  emit('select', firstKey)
}

const onSelect = (key) => {
  activeKey.value = key
  emit('select', key)
}

watch(
  () => route.name,
  () => {
    setDefaultToFirst()
  },
  { immediate: true },
)

// 如果 items 之後可能動態改（API），也補預設
watch(
  () => props.items,
  () => {
    if (!activeKey.value) setDefaultToFirst()
  },
  { deep: true },
)
</script>

<style scoped>
.schedule-side {
  width: 240px;
  min-width: 240px;
  height: 100%;
  border-right: 1px solid #d9d9d9;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}

.schedule-side__list {
  padding-top: 6px;
}

.schedule-side__item {
  border-radius: 0;
  min-height: 52px;
}

.schedule-side__text {
  color: #333;
  font-size: 22px;
}

.schedule-side__item--active {
  background: #f7e7b2;
}

.schedule-side__item--active .schedule-side__text {
  font-weight: 700;
}
</style>
