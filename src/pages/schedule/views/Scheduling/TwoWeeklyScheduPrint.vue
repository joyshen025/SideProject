<template>
  <q-page class="q-pa-md two-week-print">
    <!-- Toolbar -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">開始日期:</div>

          <!-- 你也可以改成 my-date-input，這裡用 Quasar 內建 q-input + q-date -->
          <q-input v-model="startDateStr" dense outlined class="w-160" readonly>
            <template #append>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="startDateStr" mask="YYYY-MM-DD" />
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>

        <q-space />

        <div class="col-auto row items-center no-wrap">
          <q-btn
            color="primary"
            unelevated
            icon="search"
            label="查找"
            class="q-mr-sm"
            @click="fetchData"
          />
          <q-btn
            color="grey-7"
            outline
            icon="file_download"
            label="To Excel"
            class="q-mr-sm"
            @click="toExcel"
          />
          <q-btn color="positive" outline icon="print" label="列印" @click="onPrint" />
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="table-wrap">
      <table class="tw-table">
        <thead>
          <tr>
            <th class="sticky th-bed" rowspan="2">床位</th>
            <th class="sticky th-shift" rowspan="2">時間</th>

            <!-- 第一列：週幾 -->
            <th v-for="d in dateCols" :key="'w-' + d.dateKey" class="th-day">
              週{{ d.weekLabel }}
            </th>
          </tr>

          <tr>
            <!-- 第二列：日期 -->
            <th v-for="d in dateCols" :key="'d-' + d.dateKey" class="th-date">
              {{ d.mmdd }}
            </th>
          </tr>
        </thead>

        <tbody>
          <template v-for="bed in beds" :key="bed.id">
            <tr v-for="shift in shifts" :key="bed.id + '-' + shift.key">
              <!-- 床位 -->
              <td v-if="shift.key === shifts[0].key" class="sticky td-bed" :rowspan="shifts.length">
                <div class="bed-no">{{ bed.bedNo }}</div>
                <div class="bed-type">{{ bed.machineType }}</div>
              </td>

              <!-- 時段 -->
              <td class="sticky td-shift">
                {{ shift.label }}
              </td>

              <!-- 14 天 -->
              <td
                v-for="d in dateCols"
                :key="cellKey(bed.id, shift.key, d.dateKey)"
                class="td-cell"
              >
                <span class="cell-text">
                  {{ getAssignedName(bed.id, shift.key, d.dateKey) }}
                </span>
              </td>
            </tr>
          </template>

          <tr v-if="!beds.length">
            <td :colspan="2 + dateCols.length" class="empty-row">目前沒有資料</td>
          </tr>
        </tbody>
      </table>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

/** ========== 工具 ========= */
const pad2 = (n) => String(n).padStart(2, '0')
const toYmd = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
const toMmdd = (d) => `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}`
const weekLabels = ['日', '一', '二', '三', '四', '五', '六']

// ✅ 取「下週一」當起始（下週 + 下下週）
const getNextMonday = (from = new Date()) => {
  const d = new Date(from)
  d.setHours(0, 0, 0, 0)

  const day = d.getDay() // 0(日)~6(六)
  const daysUntilNextMonday = (8 - day) % 7 || 7 // 一律取「下週」一
  d.setDate(d.getDate() + daysUntilNextMonday)
  return d
}

/** ========== 狀態：開始日期 ========= */
const startDateStr = ref(toYmd(getNextMonday()))
const startDate = computed(() => {
  const [y, m, d] = startDateStr.value.split('-').map((x) => Number(x))
  const dt = new Date(y, m - 1, d)
  dt.setHours(0, 0, 0, 0)
  return dt
})

/** ========== 日期欄：下週 + 下下週（14天） ========= */
const dateCols = computed(() => {
  const arr = []
  const base = new Date(startDate.value)
  base.setHours(0, 0, 0, 0)

  for (let i = 0; i < 14; i++) {
    const d = new Date(base)
    d.setDate(base.getDate() + i)

    arr.push({
      dateKey: toYmd(d),
      mmdd: toMmdd(d),
      weekLabel: weekLabels[d.getDay()],
    })
  }
  return arr
})

/** ========== 班別 ========= */
const shifts = ref([
  { key: 'am', label: '早' },
  { key: 'mid', label: '中' },
  { key: 'pm', label: '晚' },
])

/** ========== 床位資料（示範） ========= */
const beds = ref([
  { id: 208, bedNo: '208', machineType: 'HD' },
  { id: 209, bedNo: '209', machineType: 'HDF' },
  { id: 210, bedNo: '210', machineType: 'HD' },
  { id: 211, bedNo: '211', machineType: 'HDF' },
  { id: 212, bedNo: '212', machineType: 'HDF' },
  { id: 213, bedNo: '213', machineType: 'HDF' },
])

/**
 * 排班資料：key = `${bedId}-${shiftKey}-${YYYY-MM-DD}`
 * value = { id, name, personId }
 */
const scheduleMap = ref({
  // demo
  '208-am-2026-01-05': { id: 'p1', name: '王曉明', personId: 'A123...' },
})

const cellKey = (bedId, shiftKey, dateKey) => `${bedId}-${shiftKey}-${dateKey}`
const getAssignedName = (bedId, shiftKey, dateKey) =>
  scheduleMap.value[cellKey(bedId, shiftKey, dateKey)]?.name || ''

/** ========== 查找（你之後接 API 改這裡） ========= */
const fetchData = async () => {
  try {
    // TODO:
    // 你未來接 API：用 startDateStr.value 當查詢起始（下週一）
    // const res = await api.get('/DialysisSchedule', { params: { startDate: startDateStr.value } })
    // beds.value = res.data.Beds
    // scheduleMap.value = res.data.ScheduleMap

    $q.notify({
      type: 'positive',
      message: `查找成功（示範）開始日期：${startDateStr.value}`,
      position: 'top',
    })
  } catch (e) {
    console.error(e)
    $q.notify({ type: 'negative', message: '查找失敗', position: 'top' })
  }
}

/** ========== To Excel（先 placeholder） ========= */
const toExcel = () => {
  $q.notify({ type: 'info', message: 'To Excel：請接後端或用前端匯出（示範）', position: 'top' })
}

/** ========== 列印 ========= */
const onPrint = () => window.print()

// 你也可以改成：日期一變就自動查找
// watch(startDateStr, () => fetchData())
</script>

<style scoped>
.toolbar {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.label {
  color: #374151;
  font-size: 16px;
  font-weight: 900;
}

/* 表格容器：垂直/水平滾動 */
.table-wrap {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: auto;

  /* ✅ 讓資料多時有垂直滾輪 */
  max-height: calc(100vh - 190px);
}

/* 表格本體 */
.tw-table {
  border-collapse: separate;
  border-spacing: 0;
  width: max-content;
  min-width: 100%;
  background: #fff;
}

.tw-table th,
.tw-table td {
  border-right: 1px solid #eef2f7;
  border-bottom: 1px solid #eef2f7;
  padding: 8px 10px;
  white-space: nowrap;

  /* ✅ 字體加大加粗（你之前要的） */
  font-size: 16px;
  font-weight: 900;
}

.tw-table thead th {
  position: sticky;
  top: 0;
  z-index: 5;
  background: #f3f4f6;
  border-bottom: 1px solid #e5e7eb;
}

/* sticky 左側兩欄 */
.sticky {
  position: sticky;
  left: 0;
  z-index: 6;
  background: #fff;
}

.th-bed {
  left: 0;
  width: 80px;
}
.th-shift {
  left: 80px;
  width: 70px;
}

/* tbody 左側 sticky 也要對齊 */
.td-bed {
  left: 0;
  width: 80px;
}
.td-shift {
  left: 80px;
  width: 70px;
  text-align: center;
}

.th-day,
.th-date {
  text-align: center;
  min-width: 90px;
}

/* 床位顯示 */
.bed-no {
  color: #0b7a1b;
}
.bed-type {
  color: #0b7a1b;
  font-size: 14px;
  font-weight: 900;
  margin-top: 2px;
}

/* cell */
.td-cell {
  text-align: center;
}
.cell-text {
  display: inline-block;
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* empty */
.empty-row {
  text-align: center;
  padding: 16px !important;
  color: #6b7280;
}

/* 列印設定 */
@media print {
  @page {
    size: A4 landscape;
    margin: 10mm;
  }

  .toolbar {
    display: none;
  }

  .table-wrap {
    max-height: none;
    overflow: visible;
    border: none;
  }

  .tw-table {
    width: 100%;
  }

  /* 列印時保持 header 在每頁上方（多頁也比較穩） */
  thead {
    display: table-header-group;
  }
}
</style>
