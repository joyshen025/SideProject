<template>
  <q-page class="q-pa-md biweek-page">
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">區域:</div>
          <q-select
            v-model="filters.area"
            :options="areaOptions"
            dense
            outlined
            emit-value
            map-options
            class="w-160"
          />
        </div>

        <q-space />

        <div class="col-auto row items-center no-wrap">
          <q-btn
            color="primary"
            outline
            icon="save"
            label="保存"
            class="q-mr-sm"
            :disable="!dirty"
            @click="onSave"
          />
          <q-btn
            color="negative"
            outline
            icon="restart_alt"
            label="重整"
            class="q-mr-sm"
            @click="onReset"
          />
        </div>
      </div>
    </div>

    <div class="layout">
      <!-- Left: schedule -->
      <div class="left">
        <div class="table-wrap">
          <table class="schedule-table">
            <thead>
              <tr>
                <th>床位</th>
                <th>時段</th>
                <th v-for="d in dateCols" :key="d.key" class="th-day">
                  <div class="day-top">{{ d.mmdd }}</div>
                  <div class="day-sub">{{ d.weekLabel }}</div>
                </th>
              </tr>
            </thead>

            <tbody>
              <template v-for="bed in viewBeds" :key="bed.id">
                <tr v-for="shift in shifts" :key="bed.id + '-' + shift.key">
                  <td v-if="shift.key === 'am'" class="td-bed" :rowspan="shifts.length">
                    <div class="bed-box">
                      <div class="bed-no">{{ bed.bedNo }}</div>
                      <div class="bed-type">{{ bed.machineType }}</div>
                    </div>
                  </td>

                  <!-- 時段 -->
                  <td class="td-shift">
                    {{ shift.label }}
                  </td>

                  <!-- 14 天格子 -->
                  <td
                    v-for="d in dateCols"
                    :key="cellKey(bed.id, shift.key, d.dateKey)"
                    class="td-cell"
                    :class="[cellClass(bed.id, shift.key, d.dateKey), shiftRowClass(shift.key)]"
                    @click="onCellClick(bed.id, shift.key, d.dateKey)"
                  >
                    <div class="cell-inner">
                      <div
                        v-if="getAssigned(bed.id, shift.key, d.dateKey)"
                        class="cell-name"
                        :title="getAssigned(bed.id, shift.key, d.dateKey).name"
                      >
                        {{ getAssigned(bed.id, shift.key, d.dateKey).name }}
                      </div>
                      <div v-else class="cell-empty">空床</div>
                    </div>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>

      <div class="right">
        <div class="right-panel">
          <div class="panel-title">過濾條件</div>

          <div class="q-gutter-sm q-pa-sm">
            <q-input v-model="personFilters.name" dense outlined label="姓名" />
            <q-input v-model="personFilters.personId" dense outlined label="身份證號" />
            <div class="row q-gutter-sm">
              <q-btn color="primary" outline label="搜尋" @click="noop" />
              <q-btn color="grey-7" outline label="清除" @click="clearPersonFilters" />
            </div>
          </div>

          <q-separator />

          <div class="list-head">
            <div class="lh-name">姓名</div>
            <div class="lh-id">身份證號</div>
            <div class="lh-days">已排天數</div>
          </div>

          <div class="people-list">
            <div
              v-for="p in filteredPeople"
              :key="p.id"
              class="people-row"
              :class="{ active: selectedPerson && selectedPerson.id === p.id }"
              @click="selectPerson(p)"
            >
              <div class="pr-name">{{ p.name }}</div>
              <div class="pr-id">{{ p.personId }}</div>
              <div class="pr-days">{{ personAssignedDaysCount(p.id) }}</div>
            </div>
          </div>

          <div class="right-foot">
            <div class="text-grey-7">
              已選：<span class="text-weight-bold">{{
                selectedPerson ? selectedPerson.name : '（尚未選）'
              }}</span>
            </div>
            <q-btn
              dense
              outline
              color="grey-7"
              label="取消選取"
              class="q-mt-sm full-width"
              @click="selectedPerson = null"
            />
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const filters = ref({
  area: '2A',
})

const areaOptions = [
  { label: '2樓A區', value: '2A' },
  { label: '2樓B區', value: '2B' },
  { label: '3樓A區', value: '3A' },
  { label: '3樓B區', value: '3B' },
]

const areaMap = computed(() => {
  const map = {}
  areaOptions.forEach((x) => (map[x.value] = x.label))
  return map
})

const beds = ref([
  { id: 208, area: '2A', bedNo: '208', machineType: 'HD' },
  { id: 209, area: '2A', bedNo: '209', machineType: 'HDF' },
  { id: 210, area: '2A', bedNo: '210', machineType: 'HD' },
  { id: 211, area: '2A', bedNo: '211', machineType: 'HDF' },
  { id: 212, area: '2A', bedNo: '212', machineType: 'HDF' },
  { id: 213, area: '2A', bedNo: '213', machineType: 'HDF' },
])

const viewBeds = computed(() => beds.value.filter((b) => b.area === filters.value.area))
const filtersAreaLabel = computed(() => areaMap.value[filters.value.area] || filters.value.area)
filters.value.areaLabel = filtersAreaLabel.value

/** ========= 時段（早/中/晚） ========= */
const shifts = [
  { key: 'am', label: '早' },
  { key: 'mid', label: '中' },
  { key: 'pm', label: '晚' },
]

/** ========= 日期：下週 + 下下週（共 14 天） ========= */
const pad2 = (n) => String(n).padStart(2, '0')
const toYmd = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
const toMmdd = (d) => `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}`

const weekLabels = ['日', '一', '二', '三', '四', '五', '六']

// 取得「下週一」(週一=1，週日=0)
const getNextMonday = (from = new Date()) => {
  const d = new Date(from)
  d.setHours(0, 0, 0, 0)

  const day = d.getDay() // 0(日)~6(六)
  const daysUntilNextMonday = (8 - day) % 7 || 7 // 一律取「下週」一
  d.setDate(d.getDate() + daysUntilNextMonday)
  return d
}

const startDate = ref(getNextMonday()) // ✅ 下週一

const dateCols = computed(() => {
  const arr = []
  const base = new Date(startDate.value)
  base.setHours(0, 0, 0, 0)

  for (let i = 0; i < 14; i++) {
    const d = new Date(base)
    d.setDate(base.getDate() + i)

    arr.push({
      key: toYmd(d),
      dateKey: toYmd(d),
      mmdd: toMmdd(d),
      weekLabel: weekLabels[d.getDay()],
    })
  }
  return arr
})

/** ========= 右側：人員 ========= */
const people = ref([
  { id: 'p1', name: '王曉明', personId: 'A123456789' },
  { id: 'p2', name: '劉秀麗', personId: 'H101078377' },
  { id: 'p3', name: '鄭綺蓉', personId: 'P120937065' },
  { id: 'p4', name: '張阿火', personId: 'N121457109' },
  { id: 'p1', name: '王曉明', personId: 'A123456789' },
  { id: 'p2', name: '劉秀麗', personId: 'H101078377' },
  { id: 'p3', name: '鄭綺蓉', personId: 'P120937065' },
  { id: 'p4', name: '張阿火', personId: 'N121457109' },
  { id: 'p1', name: '王曉明', personId: 'A123456789' },
  { id: 'p2', name: '劉秀麗', personId: 'H101078377' },
  { id: 'p3', name: '鄭綺蓉', personId: 'P120937065' },
  { id: 'p4', name: '張阿火', personId: 'N121457109' },
])

const personFilters = ref({
  name: '',
  personId: '',
})

const filteredPeople = computed(() => {
  const n = personFilters.value.name.trim()
  const pid = personFilters.value.personId.trim()

  return people.value.filter((p) => {
    if (n && !p.name.includes(n)) return false
    if (pid && !p.personId.includes(pid)) return false
    return true
  })
})

const clearPersonFilters = () => {
  personFilters.value.name = ''
  personFilters.value.personId = ''
}

const selectedPerson = ref(null)
const selectPerson = (p) => {
  selectedPerson.value = p
}

/** ========= 排班資料：key = bedId-shift-YYYY-MM-DD ========= */
const cellKey = (bedId, shiftKey, dateKey) => `${bedId}-${shiftKey}-${dateKey}`

const scheduleMap = ref({})

const getAssigned = (bedId, shiftKey, dateKey) =>
  scheduleMap.value[cellKey(bedId, shiftKey, dateKey)] || null

/** ========= 規則：同一人同一天只能排一次（不管早中晚、哪張床） ========= */
const isPersonScheduledOnDate = (personId, dateKey) => {
  const map = scheduleMap.value
  return Object.keys(map).some((k) => k.endsWith(`-${dateKey}`) && map[k] && map[k].id === personId)
}

const personAssignedDaysCount = (personId) => {
  const seen = new Set()
  const map = scheduleMap.value
  Object.keys(map).forEach((k) => {
    const v = map[k]
    if (!v || v.id !== personId) return
    const dateKey = k.split('-').slice(-3).join('-') // YYYY-MM-DD
    seen.add(dateKey)
  })
  return seen.size
}

/** ========= 點格子：加入 / 清空 / 快速選人 ========= */
const dirty = ref(false)
let snapshot = JSON.stringify(scheduleMap.value)

const markDirty = () => {
  dirty.value = true
}

const selectedCell = ref(null) // { bedId, shiftKey, dateKey }

const onCellClick = (bedId, shiftKey, dateKey) => {
  selectedCell.value = { bedId, shiftKey, dateKey }

  const key = cellKey(bedId, shiftKey, dateKey)
  const current = scheduleMap.value[key]

  // 1) 點有人的格子：先選到那個人（方便換人）
  if (current) {
    const p = people.value.find((x) => x.id === current.id)
    if (p) selectedPerson.value = p

    // 再點一次同格子：清空
    if (selectedPerson.value && selectedPerson.value.id === current.id) {
      delete scheduleMap.value[key]
      markDirty()
      return
    }
  }

  // 2) 沒選人：不做事
  if (!selectedPerson.value) {
    $q.notify({ type: 'warning', message: '請先在右邊選擇一位人員', position: 'top' })
    return
  }

  // 3) 同一天已排過：禁止
  if (isPersonScheduledOnDate(selectedPerson.value.id, dateKey)) {
    $q.notify({ type: 'negative', message: '同一人同一天只能排一次', position: 'top' })
    return
  }

  // 4) 寫入
  scheduleMap.value[key] = {
    id: selectedPerson.value.id,
    name: selectedPerson.value.name,
    personId: selectedPerson.value.personId,
  }
  markDirty()
}

/** ========= 格子樣式 ========= */
const cellClass = (bedId, shiftKey, dateKey) => {
  const assigned = getAssigned(bedId, shiftKey, dateKey)
  const isSelected =
    selectedCell.value &&
    selectedCell.value.bedId === bedId &&
    selectedCell.value.shiftKey === shiftKey &&
    selectedCell.value.dateKey === dateKey

  const danger =
    selectedPerson.value && !assigned && isPersonScheduledOnDate(selectedPerson.value.id, dateKey)

  const canDrop = selectedPerson.value && !assigned && !danger

  return {
    'cell-has': !!assigned,
    'cell-selected': isSelected,
    'cell-danger': danger,
    'cell-candrop': canDrop,
  }
}

const shiftRowClass = (shiftKey) => {
  if (shiftKey === 'am') return 'row-am'
  if (shiftKey === 'mid') return 'row-mid'
  return 'row-pm'
}

/** ========= 操作 ========= */
const onSave = async () => {
  snapshot = JSON.stringify(scheduleMap.value)
  dirty.value = false
  $q.notify({ type: 'positive', message: '已保存（示範）', position: 'top' })
}

const onReset = () => {
  scheduleMap.value = JSON.parse(snapshot)
  dirty.value = false
  $q.notify({ type: 'info', message: '已重整（回復）', position: 'top' })
}

// const onPrint = () => window.print()
const noop = () => {}
</script>

<style scoped>
.toolbar {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.label {
  color: #374151;

  font-weight: 700;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 12px;
  align-items: start;
}

.left-head {
  padding: 8px 4px 10px 4px;
}
.title {
  font-weight: 900;
  color: #111827;
}
.sub {
  color: #6b7280;
  margin-top: 2px;
}

/* 左邊 */
.table-wrap {
  border: 1px solid #e5e7eb;
  border-radius: 6px;

  max-height: calc(100vh - 190px);
  overflow-y: auto;
  overflow-x: auto;
}

/* table */
.schedule-table {
  border-collapse: separate;
  border-spacing: 0;
  width: max-content;
  min-width: 100%;
}

.schedule-table thead th {
  position: sticky;
  top: 0;
  background: #f3f4f6;
  z-index: 5;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 800;

  color: #111827;
  padding: 8px 10px;
  white-space: nowrap;
}

.day-top {
  font-weight: 900;
}
.day-sub {
  color: #6b7280;
}

/* body */
.schedule-table tbody td {
  border-bottom: 1px solid #eef2f7;
  border-right: 1px solid #eef2f7;
  height: 44px;
  padding: 0;
}

.td-bed {
  padding: 8px 10px !important;
}
.bed-box {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.bed-no {
  color: #0b7a1b;
  font-weight: 900;
}
.bed-type {
  color: #0b7a1b;
  font-weight: 900;
}

.td-shift {
  text-align: center;
  font-weight: 900;
  color: #111827;
  background: #fff;
}

.td-cell {
  cursor: pointer;
}
.cell-inner {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
}
.cell-empty {
  color: #ef4444;
  font-weight: 900;
}
.cell-name {
  color: #111827;
  font-weight: 900;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 右邊 */
.right-panel {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;

  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 190px);
}

.panel-title {
  background: #f3f4f6;
  padding: 10px 12px;
  font-weight: 900;
  color: #111827;
}

.row-am .cell-inner {
  background: #bffcff; /* 早：淺藍 */
}
.row-mid .cell-inner {
  background: #baffb8; /* 中：淺綠 */
}
.row-pm .cell-inner {
  background: #2cff86; /* 晚：亮綠 */
}

.cell-candrop .cell-inner {
  background: #c7e0fd !important;
}
.cell-danger .cell-inner {
  background: #fee2e2 !important;
}
.cell-selected .cell-inner {
  outline: 2px solid #23c06f;
  outline-offset: -2px;
}

.list-head {
  display: grid;
  grid-template-columns: 1fr 1fr 70px;
  gap: 8px;
  padding: 10px 12px;
  font-weight: 900;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}

.people-list {
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  min-height: 0;
}

.people-row {
  display: grid;
  grid-template-columns: 1fr 1fr 70px;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
}
.people-row:hover {
  background: #f9fafb;
}
.people-row.active {
  background: #e0f2fe;
  border-left: 4px solid #0284c7;
  padding-left: 8px;
}
.pr-name {
  font-weight: 900;
  color: #dc2626;
}
.pr-id {
  font-weight: 800;
  color: #dc2626;
}
.pr-days {
  text-align: right;
  font-weight: 900;
  color: #111827;
}

.right-foot {
  padding: 10px 12px;
  border-top: 1px solid #e5e7eb;
  background: #fff;
}
</style>
