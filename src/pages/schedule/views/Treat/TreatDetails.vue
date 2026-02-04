<!-- TreatDetails.vue -->
<template>
  <q-page class="q-pa-md treat-page">
    <!-- Top strip (圖1：長期/短期/處方範本 + 日期切換) -->
    <div class="top-strip">
      <div class="top-left">
        <q-btn
          class="pill-btn"
          unelevated
          no-caps
          icon="emoji_events"
          label="長期醫囑"
          :class="{ active: activeType === 'long' }"
          @click="activeType = 'long'"
        />
        <q-btn
          class="pill-btn"
          unelevated
          no-caps
          icon="emoji_events"
          label="短期醫囑"
          :class="{ active: activeType === 'short' }"
          @click="activeType = 'short'"
        />
        <q-btn
          class="pill-btn orange"
          unelevated
          no-caps
          icon="article"
          label="處方範本"
          :class="{ active: activeType === 'template' }"
          @click="activeType = 'template'"
        />
      </div>

      <div class="top-right">
        <q-btn
          v-for="d in dateTabs"
          :key="d.key"
          class="date-btn"
          unelevated
          no-caps
          :class="{ active: activeDateKey === d.key }"
          @click="activeDateKey = d.key"
        >
          <span class="date-text">{{ d.label }}</span>
        </q-btn>
      </div>
    </div>

    <!-- Action toolbar (圖1：用藥範本/增加/列印/To Excel/存在HIS) -->
    <div class="action-bar">
      <div class="action-left">
        <q-btn
          outline
          color="primary"
          icon="folder"
          label="用藥範本"
          class="act-btn"
          @click="noop"
        />
        <q-btn outline color="primary" icon="add" label="增加" class="act-btn" @click="onAdd" />
        <q-btn outline color="primary" icon="print" label="列印" class="act-btn" @click="noop" />
        <q-btn
          outline
          color="positive"
          icon="grid_on"
          label="To Excel"
          class="act-btn"
          @click="noop"
        />
        <q-btn outline color="positive" icon="save" label="存在HIS" class="act-btn" @click="noop" />
      </div>
    </div>

    <!-- Table -->
    <div class="table-wrap">
      <q-table
        flat
        bordered
        :rows="displayRows"
        :columns="columns"
        row-key="id"
        hide-pagination
        :rows-per-page-options="[0]"
        class="simple-table"
      >
        <!-- edit icon -->
        <template #body-cell-edit="{ row }">
          <q-td class="text-center">
            <q-btn flat dense round icon="edit" class="edit-btn" @click="onEdit(row)" />
          </q-td>
        </template>

        <!-- drug name bold -->
        <template #body-cell_drugName="{ row }">
          <q-td class="text-left text-weight-bold">
            {{ row.drugName }}
          </q-td>
        </template>

        <!-- status -->
        <template #body-cell_status="{ row }">
          <q-td class="text-left text-weight-bold">
            {{ row.status }}
          </q-td>
        </template>
      </q-table>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

/* ===== top tabs ===== */
const activeType = ref('long') // long | short | template
const dateTabs = ref([
  { key: '2026-01-02', label: '2026-01-02(五)' },
  { key: '2026-01-05', label: '2026-01-05(一)' },
  { key: '2026-01-07', label: '2026-01-07(三)' },
  { key: '2026-01-09', label: '2026-01-09(五)' },
])
const activeDateKey = ref(dateTabs.value[0]?.key || '')

/* ===== table ===== */
const columns = [
  { name: 'date', label: '日期', field: 'date', align: 'left' },
  { name: 'time', label: '記錄時間', field: 'time', align: 'left' },
  { name: 'doctor', label: '主治醫生', field: 'doctor', align: 'left' },
  { name: 'drugName', label: '藥品名稱', field: 'drugName', align: 'left' },
  { name: 'dose', label: '劑量', field: 'dose', align: 'left' },
  { name: 'freq', label: '頻率', field: 'freq', align: 'left' },
  { name: 'route', label: '給藥方式', field: 'route', align: 'left' },
  { name: 'remark', label: '備註', field: 'remark', align: 'left' },
  { name: 'stopDate', label: '停用日期', field: 'stopDate', align: 'left' },
  { name: 'status', label: '狀態', field: 'status', align: 'left' },
  { name: 'edit', label: '', field: 'edit', align: 'center' },
]

// demo rows（你換成 API）
const rows = ref([
  {
    id: 'r1',
    dateKey: '2026-01-02',
    type: 'long',
    date: '2025-12-18',
    time: '16:30',
    doctor: 'cc',
    drugName: 'BECAME 複方/TAB.',
    dose: '2.0g',
    freq: '透析後',
    route: '靜脈推注',
    remark: '',
    stopDate: '',
    status: '',
  },
  {
    id: 'r2',
    dateKey: '2026-01-02',
    type: 'long',
    date: '2025-12-18',
    time: '16:30',
    doctor: 'cc',
    drugName: 'ATEOL F.C. 100MG/TAB.',
    dose: '1.0g',
    freq: '透析後',
    route: '靜脈推注',
    remark: '',
    stopDate: '',
    status: '',
  },
  {
    id: 'r3',
    dateKey: '2026-01-02',
    type: 'long',
    date: '2025-12-18',
    time: '16:30',
    doctor: 'cc',
    drugName: 'BECAME 4MG/TAB.',
    dose: '2.0g',
    freq: '透析後',
    route: '靜脈推注',
    remark: '',
    stopDate: '',
    status: '',
  },
  {
    id: 'r4',
    dateKey: '2026-01-02',
    type: 'long',
    date: '2025-12-18',
    time: '16:30',
    doctor: 'cc',
    drugName: 'BECAME TABLETS',
    dose: '2.0g',
    freq: '透析後',
    route: '靜脈推注',
    remark: '',
    stopDate: '',
    status: '',
  },
])

const displayRows = computed(() => {
  return rows.value.filter((r) => {
    if (activeDateKey.value && r.dateKey !== activeDateKey.value) return false
    if (activeType.value === 'template') return true
    return r.type === activeType.value
  })
})

const onAdd = () => {
  $q.notify({ type: 'info', message: '新增（示範）', position: 'top' })
}
const onEdit = (row) => {
  $q.notify({ type: 'info', message: `編輯：${row.drugName}`, position: 'top' })
}
const noop = () => {}
</script>

<style scoped>
.top-strip {
  border-radius: 6px;
  padding: 10px 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
}

.top-left {
  display: flex;
  gap: 10px;
  flex: 0 0 auto;
}

.pill-btn {
  background: #4caf50; /* 圖1 左側綠 */
  color: #fff;
  font-weight: 900;
  border-radius: 6px;
  height: 36px;
  padding: 0 14px;
}
.pill-btn.orange {
  background: #f59e0b;
}

.pill-btn.active {
  filter: brightness(1.05);
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: -2px;
}

.top-right {
  display: flex;
  gap: 8px;
  flex: 1;
  justify-content: flex-start;
  overflow-x: auto;
}

.date-btn {
  background: #f59e0b;
  color: #fff;
  border-radius: 4px;
  height: 36px;
  padding: 0 14px;
  font-weight: 900;
  flex: 0 0 auto;
  border: 2px solid rgba(0, 0, 0, 0.08);
}
.date-btn.active {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.6);
}

.date-text {
  vertical-align: middle;
}

.action-bar {
  margin-top: 10px;
  background: #ffffff;
  border: 1px solid #dfe6ef;
  border-radius: 6px;
  padding: 10px;
}

.action-left {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.act-btn {
  font-weight: 900;
}

.table-wrap {
  margin-top: 10px;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
}

.simple-table :deep(thead th) {
  font-size: 18px;
  background: #f3f4f6;
  color: #111827;
  font-weight: 700;
  white-space: nowrap;
}

.simple-table :deep(td) {
  font-weight: 700;
  color: #111827;
}
</style>
