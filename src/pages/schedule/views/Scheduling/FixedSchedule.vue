<!-- FixedSchedule.vue -->
<template>
  <q-page class="q-pa-md biweek-page">
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <!-- 樓層 -->
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">樓層:</div>

          <q-select
            v-model="filters.floor"
            :options="flootList"
            option-label="Name"
            option-value="No"
            dense
            outlined
            map-options
            emit-value
            clearable
            class="w-140"
            @update:model-value="onFilterChanged"
          />
        </div>

        <!-- 床區 -->
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">床區:</div>

          <q-select
            v-model="filters.area"
            :options="bedAreaList"
            option-label="Name"
            option-value="No"
            dense
            outlined
            map-options
            emit-value
            clearable
            class="w-140"
            @update:model-value="onFilterChanged"
          />
        </div>

        <q-space />

        <!-- 右側按鈕 -->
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
      <div class="left">
        <div class="table-wrap">
          <table class="schedule-table">
            <thead>
              <tr>
                <th>床位</th>
                <th v-for="d in dayCols" :key="d.key" class="th-day">
                  <div class="day-sub">{{ d.label }}</div>
                </th>
              </tr>
            </thead>

            <tbody>
              <template v-for="bed in viewBeds" :key="bed.id">
                <tr v-for="shift in shifts" :key="bed.id + '-' + shift.key">
                  <td v-if="shift.key === '001'" class="td-bed" :rowspan="shifts.length">
                    <div class="bed-box">
                      <div class="bed-no">{{ bed.bedNo }}</div>
                      <div class="bed-type">{{ bed.machineType }}</div>
                    </div>
                  </td>

                  <!-- Day1~Day14 -->
                  <td
                    v-for="d in dayCols"
                    :key="cellKey(bed.id, shift.key, d.dayKey)"
                    class="td-cell"
                    :class="[cellClass(bed.id, shift.key, d.dayKey), shiftRowClass(shift.key)]"
                    @click="onCellClick(bed.id, shift.key, d.dayKey)"
                  >
                    <div class="cell-inner">
                      <template v-if="assignedOf(bed.id, shift.key, d.dayKey)">
                        <div
                          class="cell-name"
                          :title="assignedOf(bed.id, shift.key, d.dayKey).name"
                        >
                          {{ assignedOf(bed.id, shift.key, d.dayKey).name }}
                        </div>
                      </template>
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
              <!-- ✅ O(1) -->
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
import { computed, onMounted, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { getAppointmentStatic, getFloor, getBedArea } from 'src/boot/api'

const $q = useQuasar()

const flootList = ref([])
const bedAreaList = ref([])

const GetFloor = async () => {
  try {
    const res = await getFloor()
    const list = res?.data ?? res ?? []
    flootList.value = Array.isArray(list) ? list : []
    if (!flootList.value.length) throw new Error('empty floor list')
  } catch (err) {
    console.error('[getFloor] error:', err)
    flootList.value = []
    $q.notify({ type: 'negative', message: '樓層清單取得失敗', position: 'top' })
  }
}

const GetBedArea = async (floor) => {
  if (!floor) {
    bedAreaList.value = []
    return
  }

  try {
    const res = await getBedArea(floor)
    const list = res?.data ?? res ?? []
    bedAreaList.value = Array.isArray(list) ? list : []
  } catch (err) {
    console.error('[getBedArea] error:', err)
    bedAreaList.value = []
    $q.notify({ type: 'negative', message: '床區清單取得失敗', position: 'top' })
  }
}

const filters = ref({
  floor: '2',
  area: '',
})

const onFilterChanged = () => {
  selectedCell.value = null
}

watch(
  () => filters.value.floor,
  async (val) => {
    filters.value.area = ''
    await GetBedArea(val)
  },
)

const shifts = [
  { key: '001', label: '早' },
  { key: '002', label: '中' },
  { key: '003', label: '晚' },
]

const shiftRowClass = (shiftKey) => {
  if (shiftKey === '001') return 'row-am'
  if (shiftKey === '002') return 'row-mid'
  return 'row-pm'
}

const dayCols = computed(() => {
  const arr = []
  for (let i = 1; i <= 14; i++) {
    arr.push({ key: `Day${i}`, dayKey: `Day${i}`, label: `Day ${i}` })
  }
  return arr
})

const beds = ref([])
const scheduleMap = ref({})

const mapToDayKey = (r) => {
  const week = Number(String(r.Descciption ?? '').trim())
  const weekday = Number(String(r.MacType ?? '').trim())
  if (!Number.isFinite(week) || !Number.isFinite(weekday)) return null
  if (weekday < 1 || weekday > 7) return null

  const dayIndex = (week - 1) * 7 + weekday
  if (dayIndex < 1 || dayIndex > 14) return null
  return `Day${dayIndex}`
}

const pad3 = (v) =>
  String(v ?? '')
    .trim()
    .padStart(3, '0')

const bedIdOf = (floor, area, bedNo) => `${floor}-${area}-${bedNo}`

/** viewBeds：依 filters.floor + filters.area 篩 */
const viewBeds = computed(() => {
  const { floor, area } = filters.value

  return beds.value.filter((b) => {
    if (floor && String(b.floor) !== String(floor)) return false
    if (area && String(b.area) !== String(area)) return false
    return true
  })
})

const cellKey = (bedId, shiftKey, dayKey) => `${bedId}-${shiftKey}-${dayKey}`
const getAssigned = (bedId, shiftKey, dayKey) =>
  scheduleMap.value[cellKey(bedId, shiftKey, dayKey)] || null

const assignedOf = (bedId, shiftKey, dayKey) => getAssigned(bedId, shiftKey, dayKey)

const people = ref([
  { id: 'p1', name: '王曉明', personId: 'A123456789' },
  { id: 'p2', name: '劉秀麗', personId: 'H101078377' },
  { id: 'p3', name: '鄭綺蓉', personId: 'P120937065' },
  { id: 'p4', name: '張阿火', personId: 'N121457109' },
])

const personFilters = ref({ name: '', personId: '' })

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

const personDaySetMap = computed(() => {
  const map = new Map()
  const data = scheduleMap.value

  for (const k in data) {
    const v = data[k]
    if (!v?.id) continue
    const dayKey = k.split('-').slice(-1)[0]
    let set = map.get(v.id)
    if (!set) {
      set = new Set()
      map.set(v.id, set)
    }
    set.add(dayKey)
  }

  return map
})

const personDaysCountMap = computed(() => {
  const map = new Map()
  for (const [pid, set] of personDaySetMap.value.entries()) {
    map.set(pid, set.size)
  }
  return map
})

const selectedPersonDaySet = computed(() => {
  const pid = selectedPerson.value?.id
  if (!pid) return EMPTY_SET
  return personDaySetMap.value.get(pid) || EMPTY_SET
})

const EMPTY_SET = new Set()

const personAssignedDaysCount = (personId) => {
  return personDaysCountMap.value.get(personId) || 0
}

const dirty = ref(false)
let snapshot = JSON.stringify({})

const markDirty = () => {
  dirty.value = true
}

const selectedCell = ref(null)

const onCellClick = (bedId, shiftKey, dayKey) => {
  selectedCell.value = { bedId, shiftKey, dayKey }

  const key = cellKey(bedId, shiftKey, dayKey)
  const current = scheduleMap.value[key]

  if (!selectedPerson.value) {
    $q.notify({ type: 'warning', message: '請先在右邊選擇一位人員', position: 'top' })
    return
  }

  if (current) {
    if (current.id === selectedPerson.value.id) {
      delete scheduleMap.value[key]
      markDirty()
      return
    }

    $q.notify({ type: 'negative', message: '此格已排班（非同一人），不能覆蓋', position: 'top' })
    return
  }

  if (selectedPersonDaySet.value.has(dayKey)) {
    $q.notify({ type: 'negative', message: '同一人同一天只能排一次', position: 'top' })
    return
  }

  scheduleMap.value[key] = {
    id: selectedPerson.value.id,
    name: selectedPerson.value.name,
    personId: selectedPerson.value.personId,
  }
  markDirty()
}

const cellClass = (bedId, shiftKey, dayKey) => {
  const assigned = getAssigned(bedId, shiftKey, dayKey)

  const isSelected =
    selectedCell.value &&
    selectedCell.value.bedId === bedId &&
    selectedCell.value.shiftKey === shiftKey &&
    selectedCell.value.dayKey === dayKey

  const hasSelected = !!selectedPerson.value
  const dayBlocked = hasSelected && selectedPersonDaySet.value.has(dayKey)

  const samePerson = hasSelected && assigned && assigned.id === selectedPerson.value.id
  const occupiedByOther = hasSelected && assigned && assigned.id !== selectedPerson.value.id

  const danger = hasSelected && (occupiedByOther || dayBlocked)

  const canDrop = hasSelected && !assigned && !dayBlocked

  return {
    'cell-selected': isSelected,
    'cell-danger': danger,
    'cell-candrop': canDrop,
    'cell-same': samePerson,
  }
}

const onSave = async () => {
  snapshot = JSON.stringify(scheduleMap.value)
  dirty.value = false
  $q.notify({ type: 'positive', message: '已保存（示範）', position: 'top' })
}

const onReset = () => {
  scheduleMap.value = JSON.parse(snapshot || '{}')
  dirty.value = false
  $q.notify({ type: 'info', message: '已重整（回復）', position: 'top' })
}

const noop = () => {}

const GetAppointmentStatic = async () => {
  const res = await getAppointmentStatic()
  const rows = res?.data ?? res ?? []

  if (!Array.isArray(rows)) {
    $q.notify({ type: 'negative', message: '取得排班失敗（格式非陣列）', position: 'top' })
    return
  }

  const bedMap = new Map()
  const nextScheduleMap = {}

  for (const r of rows) {
    const floor = String(r.PvFloor ?? '').trim()
    const area = String(r.PvSec ?? '').trim()
    const bedNo = String(r.PvBedno ?? '').trim()

    if (!floor || !area || !bedNo) continue

    const bedId = bedIdOf(floor, area, bedNo)
    const timeType = pad3(r.TimeType)
    const dayKey = mapToDayKey(r)

    if (!timeType || !dayKey) continue

    if (!bedMap.has(bedId)) {
      bedMap.set(bedId, {
        id: bedId,
        floor,
        area,
        bedNo,
        machineType: '',
      })
    }

    if (!r.PifId || !r.PifName) continue

    nextScheduleMap[cellKey(bedId, timeType, dayKey)] = {
      id: String(r.PifId),
      name: String(r.PifName),
      personId: String(r.PifId),
    }
  }

  beds.value = Array.from(bedMap.values())
  scheduleMap.value = nextScheduleMap

  snapshot = JSON.stringify(scheduleMap.value)
  dirty.value = false
}

onMounted(async () => {
  await GetFloor()

  if (!filters.value.floor && flootList.value.length) {
    filters.value.floor = flootList.value[0].No
  }

  await GetBedArea(filters.value.floor)

  await GetAppointmentStatic()
})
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
  font-weight: 700;
}

.w-140 {
  width: 140px;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 12px;
  align-items: start;
}

/* 左邊 */
.table-wrap {
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  max-height: calc(100vh - 200px);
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

.day-sub {
  color: #6b7280;
  font-weight: 900;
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
  background: #fff;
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

/* 空床 */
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

/* 早/中/晚 底色 */
.row-am .cell-inner {
  background: #bffcff;
}
.row-mid .cell-inner {
  background: #baffb8;
}
.row-pm .cell-inner {
  background: #2cff86;
}

/* 狀態覆蓋 */
.cell-candrop .cell-inner {
  background: #c7e0fd !important;
}
.cell-danger .cell-inner {
  background: #fee2e2 !important;
}
.cell-same .cell-inner {
  background: #79fa72 !important;
}
.cell-selected .cell-inner {
  outline: 2px solid #23c06f;
  outline-offset: -2px;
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
