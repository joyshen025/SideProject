<template>
  <aside class="schedule-side">
    <div v-for="group in groups" :key="group.key" class="schedule-side__group">
      <div class="schedule-side__group-title">
        {{ group.title }}
      </div>

      <q-list class="schedule-side__list" padding>
        <q-item
          v-for="item in group.items"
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
    </div>
  </aside>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const props = defineProps({
  modelValue: { type: String, default: '' },

  // groups: [{ key, title, items: [{ key, label }] }]
  groups: {
    type: Array,
    default: () => [
      {
        key: 'hd',
        title: '血液透析',
        items: [
          { key: 'hd_shift_handover', label: '交班記錄表' },
          { key: 'hd_ward_round', label: '查房記錄' },
          { key: 'hd_purification_record', label: '血液淨化記錄' },
          { key: 'hd_process_detail', label: '淨化過程明細' },
          { key: 'hd_purification_record_table', label: '血液淨化記錄表' },
          { key: 'hd_med_usage_stat', label: '擬用藥使用統計表' },
        ],
      },
      {
        key: 'pd',
        title: '腹膜透析',
        items: [
          { key: 'pd_catheter', label: '植管記錄' },
          { key: 'pd_patient_assessment', label: '血液透析患者評估表' },
          { key: 'pd_followup_clinic', label: '回診記錄' },
          { key: 'pd_abdomen_record', label: '腹膜炎記錄' },
          { key: 'pd_infection_trace', label: '感染記錄及追蹤' },
          { key: 'pd_nursing_assessment', label: '護理評估' },
          { key: 'pd_followup', label: '隨訪記錄' },
        ],
      },
    ],
  },
})

const emit = defineEmits(['update:modelValue', 'select'])

const getFirstKey = () => props.groups?.[0]?.items?.[0]?.key || ''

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

watch(
  () => route.name,
  () => {
    setDefaultToFirst()
  },
  { immediate: true }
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
  overflow-y: auto;
}

.schedule-side__list {
  padding-top: 0px;
  margin-bottom: 10px;
}

.schedule-side__group {
  display: flex;
  flex-direction: column;
}

.schedule-side__group-title {
  padding: 10px 12px;
  font-size: 22px;
  font-weight: 700;
  color: #333;
  border-top: 2px solid #c2c2c2;
  background: #ffffff;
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
