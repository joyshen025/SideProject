<template>
  <aside class="sys-side">
    <q-list class="sys-side__list" padding>
      <q-item
        v-for="item in items"
        :key="item.key"
        clickable
        v-ripple
        :active="item.key === activeKey"
        active-class="sys-side__item--active"
        class="sys-side__item"
        @click="onSelect(item.key)"
      >
        <q-item-section class="sys-side__text">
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
      { key: 'inventory', label: '庫存表' },
      { key: 'dailyPatientMaterial', label: '每日病患材料單' },
      { key: 'materialIssue', label: '領料單' },
      { key: 'materialReturn', label: '退料單' },
      { key: 'materialUsageStat', label: '耗材使用統計' },
      { key: 'purchaseDetail', label: '進貨明細' },
    ],
  },
})

const emit = defineEmits(['select'])

const activeKey = ref('')

// 預設第一筆 + 通知父層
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

// 切路由時重設
watch(
  () => route.name,
  () => {
    setDefaultToFirst()
  },
  { immediate: true },
)

// items 若之後是 API 載入，也補預設
watch(
  () => props.items,
  () => {
    if (!activeKey.value) setDefaultToFirst()
  },
  { deep: true },
)
</script>

<style scoped>
.sys-side {
  width: 240px;
  min-width: 240px;
  height: 100%;
  border-right: 1px solid #d9d9d9;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}

.sys-side__list {
  padding-top: 6px;
}

.sys-side__item {
  border-radius: 0;
  min-height: 44px;
}

.sys-side__text {
  color: #333;
  font-size: 22px;
}

.sys-side__item--active {
  background: #f7e7b2;
}

.sys-side__item--active .sys-side__text {
  font-weight: 700;
}
</style>
