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
      { key: 'device', label: '設備' },
      { key: 'drug_maintain', label: '藥品維護' },
      { key: 'dialysis_model', label: '透析器型號' },
      { key: 'pipe_type', label: '管路類型' },
      { key: 'pipe_model', label: '管路型號' },
      { key: 'basic_data', label: '基本資料維護' },
      { key: 'system_func', label: '系統功能設定' },
      { key: 'program_data', label: '程式資料' },
      { key: 'ward_bed', label: '病區/床號維護' },
      { key: 'bed_use', label: '病床使用紀錄' },
      { key: 'PermissionSettings', label: '權限設定維護' },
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
