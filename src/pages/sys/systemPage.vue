<template>
  <div class="flex h-full">
    <component :is="SidebarComponent" v-if="SidebarComponent" @select="onSelect" />

    <!-- 右邊內容 -->
    <div class="flex-1 p-4">
      <PermissionSettings v-if="activeKey === 'PermissionSettings'" />
      <BedsideRecords v-if="activeKey === 'bed_use'" />
      <HospitalBedMaintenance v-if="activeKey === 'ward_bed'" />
      <PipelineModel v-if="activeKey === 'pipe_model'" />
      <PipelineType v-if="activeKey === 'pipe_type'" />
      <DialyzerModel v-if="activeKey === 'dialysis_model'" />
      <DrugMaintenance v-if="activeKey === 'drug_maintain'" />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import TemplateSidebar from 'src/pages/sys/views/TemplateSidebar.vue'
import SystemSidebar from 'src/pages/sys/views/SystemSidebar.vue'
import inStockSidebar from 'src/pages/sys/views/inStockSidebar.vue'
import PermissionSettings from './views/system/PermissionSettings.vue'
import BedsideRecords from './views/system/BedsideRecords.vue'
import HospitalBedMaintenance from './views/system/HospitalBedMaintenance.vue'
import PipelineModel from './views/system/PipelineModel.vue'
import PipelineType from './views/system/PipelineType.vue'
import DialyzerModel from './views/system/DialyzerModel.vue'
import DrugMaintenance from './views/system/DrugMaintenance.vue'

const route = useRoute()
const activeKey = ref('')

const sidebarMap = {
  'sys-template': TemplateSidebar,
  'sys-system': SystemSidebar,
  'sys-inStock': inStockSidebar,
}

const SidebarComponent = computed(() => sidebarMap[route.name] || null)

const onSelect = (key) => {
  activeKey.value = key
  console.log('select:', key)
}
</script>
