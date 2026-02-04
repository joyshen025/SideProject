<template>
  <div class="flex h-full">
    <CaseInfoSidebar v-if="pageType === 'info'" v-model="activeKey" @select="onSelect" />

    <BiochemistrySidebar
      v-else-if="pageType === 'biochem'"
      v-model="activeKey"
      @select="onSelect"
    />

    <div class="flex-1 p-4">右邊內容：{{ activeKey }}</div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import CaseInfoSidebar from 'src/pages/case/views/CaseInfoSidebar.vue'
import BiochemistrySidebar from 'src/pages/case/views/BiochemistrySidebar.vue'

const route = useRoute()

const activeKey = ref('device')

const pageType = computed(() => {
  if (route.path.startsWith('/case/info')) return 'info'
  if (route.path.startsWith('/case/biochem')) return 'biochem'
  return ''
})

watch(
  () => pageType.value,
  (type) => {
    if (type === 'info') activeKey.value = 'device'
    if (type === 'biochem') activeKey.value = 'biochem_access'
  },
  { immediate: true },
)

const onSelect = (key) => {
  console.log('select:', key)
}
</script>
