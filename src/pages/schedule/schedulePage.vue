<template>
  <div class="flex h-full">
    <ScheduleSidebar v-if="pageType === 'schedulePage'" @select="onSelect" />

    <div class="flex-1">
      <WeekSchedule v-if="activeKey === 'week'" />
      <TwoWeeklySchedule v-if="activeKey === 'two_week'" />
      <TwoWeeklyScheduPrint v-if="activeKey === 'two_week_print'" />
      <FixedSchedule v-if="activeKey === 'fixed'" />
      <SchedulingSearch v-if="activeKey === 'search'" />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ScheduleSidebar from 'src/pages/schedule/views/ScheduleSidebar.vue'
import WeekSchedule from './views/Scheduling/WeekSchedule.vue'
import TwoWeeklySchedule from './views/Scheduling/TwoWeeklySchedule.vue'
import TwoWeeklyScheduPrint from './views/Scheduling/TwoWeeklyScheduPrint.vue'
import FixedSchedule from './views/Scheduling/FixedSchedule.vue'
import SchedulingSearch from './views/Scheduling/SchedulingSearch.vue'

const route = useRoute()
const activeKey = ref('')

const pageType = computed(() => {
  if (route.path.startsWith('/schedule/schedulePage')) return 'schedulePage'
  if (route.path.startsWith('/schedule/CheckInPage')) return 'CheckInPage'
  return ''
})

watch(
  () => pageType.value,
  (type) => {
    activeKey.value = ''
    if (type === 'info') activeKey.value = 'device'
    if (type === 'biochem') activeKey.value = 'biochem_access'
  },
  { immediate: true },
)

const onSelect = (key) => {
  activeKey.value = key
  console.log('select:', key)
}
</script>
