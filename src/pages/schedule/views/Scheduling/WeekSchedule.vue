<!-- WeekSchedule.vue -->
<template>
  <q-page class="q-pa-md week-page">
    <!-- Top bar -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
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

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">床區:</div>
          <q-select
            v-model="filters.area"
            :options="bedAreaList"
            option-label="Name"
            option-value="No"
            dense
            outlined
            emit-value
            map-options
            clearable
            class="w-140"
            @update:model-value="onFilterChanged"
          />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">時段:</div>
          <q-select
            v-model="filters.time"
            :options="timeOptions"
            dense
            outlined
            emit-value
            map-options
            clearable
            class="w-140"
            @update:model-value="onFilterChanged"
          />
        </div>

        <q-space />

        <div class="col-auto row items-center no-wrap">
          <q-btn
            color="primary"
            outline
            icon="save"
            label="換床保存"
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
          <q-btn
            color="info"
            outline
            icon="sync_alt"
            label="排班維護"
            class="q-mr-sm"
            @click="onMaintain"
          />
          <q-btn color="positive" outline icon="print" label="列印" @click="onPrint" />
        </div>
      </div>
    </div>

    <!-- Schedule Table -->
    <div class="schedule-wrap">
      <q-markup-table flat bordered class="schedule-table">
        <thead>
          <tr>
            <th class="th-bed">床/機型</th>
            <th class="th-day">周一</th>
            <th class="th-day">周二</th>
            <th class="th-day">周三</th>
            <th class="th-day">周四</th>
            <th class="th-day">周五</th>
            <th class="th-day">周六</th>
            <th class="th-day">周日</th>
            <th class="th-brand">機器品牌</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="bed in viewBeds" :key="bed.id" :class="rowStripeClass(bed)">
            <td class="td-bed">
              <div class="bed-pill">
                <div
                  class="bed-no"
                  :class="bed.macKind === 'Y' ? 'text-red-600' : 'text-[#0b7a1b]'"
                >
                  {{ bed.bedNo }}
                </div>

                <div
                  class="bed-type"
                  :class="bed.macKind === 'Y' ? 'text-red-600' : 'text-[#0b7a1b]'"
                >
                  {{ bed.machineType }}
                </div>
              </div>
            </td>

            <td
              v-for="d in days"
              :key="d.key"
              class="td-slot"
              @dragover.prevent
              @drop="onDropToSlot($event, bed.id, d.key)"
            >
              <div class="slot">
                <div
                  v-if="getAssigned(bed.id, d.key)"
                  class="person-chip"
                  draggable="true"
                  @dragstart="onDragStart($event, bed.id, d.key)"
                >
                  {{ getAssigned(bed.id, d.key).name }}
                </div>

                <div v-else class="slot-empty"></div>
              </div>
            </td>

            <td class="td-brand">
              <div class="brand-text">{{ bed.brand }}</div>
            </td>
          </tr>
        </tbody>
      </q-markup-table>

      <div class="hint q-mt-sm text-grey-7">
        直接拖拉「人名」到其它格子即可換床/換天；拖到同一格會無效；拖到空格=移動；拖到有人格=交換。
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useQuasar } from 'quasar'
import { getThisWeek, getFloor, getBedArea } from 'src/boot/api'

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
  time: '001',
})

const timeOptions = [
  { label: '上午', value: '001' },
  { label: '下午', value: '002' },
  { label: '晚上', value: '003' },
]

const days = [
  { key: 'mon', label: '周一' },
  { key: 'tue', label: '周二' },
  { key: 'wed', label: '周三' },
  { key: 'thu', label: '周四' },
  { key: 'fri', label: '周五' },
  { key: 'sat', label: '周六' },
  { key: 'sun', label: '周日' },
]

const beds = ref([])

const scheduleMap = ref({})

const viewBeds = computed(() => {
  const { floor, area } = filters.value
  return beds.value.filter((b) => {
    if (floor && String(b.floor) !== String(floor)) return false
    if (area && area !== 'all' && String(b.area) !== String(area)) return false
    return true
  })
})

const dirty = ref(false)
let snapshot = JSON.stringify({})

const markDirty = () => {
  dirty.value = true
}

const keyOf = (bedId, dayKey) => `${bedId}-${dayKey}`
const getAssigned = (bedId, dayKey) => scheduleMap.value[keyOf(bedId, dayKey)] || null

const loading = ref(false)

const buildQueryString = (filters) => {
  const params = new URLSearchParams()

  const floor = filters?.floor
  const area = filters?.area
  const time = filters?.time

  if (floor !== '' && floor !== null && floor !== undefined) {
    params.set('floor', String(floor))
  }

  if (area === '' || area === null || area === undefined) {
    params.set('area', 'all')
  } else {
    params.set('area', String(area))
  }

  if (time !== '' && time !== null && time !== undefined) {
    params.set('time', String(time))
  }

  const qs = params.toString()
  return qs ? `?${qs}` : ''
}
const onFilterChanged = () => {
  fetchThisWeek()
}

const normalizeWeekKey = (idx) => {
  const map = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
  return map[idx - 1]
}

const applyApiData = (rows) => {
  const list = Array.isArray(rows) ? rows : []

  beds.value = list.map((r) => ({
    id: String(r.MacBedno ?? ''),
    bedNo: String(r.MacBedno ?? ''),
    machineType: String(r.MacTyp ?? ''),
    macKind: String(r.MacKind ?? ''),
    brand: String(r.MachineBrand ?? ''),
    floor: filters.value.floor,
    area: filters.value.area || 'all',
    raw: r,
  }))

  const nextMap = {}

  for (const r of list) {
    const bedId = String(r.MacBedno ?? '')
    if (!bedId) continue

    for (let i = 1; i <= 7; i++) {
      const dayKey = normalizeWeekKey(i)
      const name = r[`Week${i}`]

      if (name === null || name === undefined) continue
      const trimmed = String(name).trim()
      if (!trimmed) continue

      nextMap[keyOf(bedId, dayKey)] = { name: trimmed }
    }
  }

  scheduleMap.value = nextMap

  snapshot = JSON.stringify(scheduleMap.value)
  dirty.value = false
}

// 取本週排班
const fetchThisWeek = async () => {
  loading.value = true
  try {
    const query = buildQueryString(filters.value)
    const res = await getThisWeek(query)

    const rows = res?.data ?? res ?? []
    console.log(111111, rows)

    applyApiData(rows)

    $q.notify({ type: 'positive', message: '已載入本週排班', position: 'top' })
  } catch (error) {
    console.error('[getThisWeek] error:', error)
    $q.notify({ type: 'negative', message: '取得排班失敗', position: 'top' })
  } finally {
    loading.value = false
  }
}

// 拖拉drag payload
const dragging = ref(null)

const onDragStart = (evt, bedId, dayKey) => {
  dragging.value = { fromBedId: bedId, fromDayKey: dayKey }
  evt.dataTransfer.effectAllowed = 'move'
  evt.dataTransfer.setData('text/plain', JSON.stringify(dragging.value))
}

const onDropToSlot = (evt, toBedId, toDayKey) => {
  let payload = dragging.value
  try {
    const txt = evt.dataTransfer.getData('text/plain')
    if (txt) payload = JSON.parse(txt)
  } catch (error) {
    console.error(error)
  }

  if (!payload) return

  const { fromBedId, fromDayKey } = payload
  if (fromBedId === toBedId && fromDayKey === toDayKey) return

  const fromKey = keyOf(fromBedId, fromDayKey)
  const toKey = keyOf(toBedId, toDayKey)

  const fromPerson = scheduleMap.value[fromKey] || null
  const toPerson = scheduleMap.value[toKey] || null
  if (!fromPerson) return

  // 移動 / 交換
  scheduleMap.value[toKey] = fromPerson
  if (toPerson) scheduleMap.value[fromKey] = toPerson
  else delete scheduleMap.value[fromKey]

  markDirty()
}

// 操作按鈕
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

const onMaintain = () => {
  $q.notify({ type: 'info', message: '排班維護（示範）', position: 'top' })
}

const onPrint = () => {
  window.print()
}

const rowStripeClass = (bed) => {
  const idx = viewBeds.value.findIndex((x) => x.id === bed.id)
  return idx % 2 === 1 ? 'row-blue' : ''
}

watch(
  () => filters.value.floor,
  async (val) => {
    filters.value.area = ''
    await GetBedArea(val)
  },
)

onMounted(async () => {
  await GetFloor()
  if (!filters.value.floor && flootList.value.length) {
    filters.value.floor = flootList.value[0].No
  }

  await GetBedArea(filters.value.floor)

  if (filters.value.floor) {
    fetchThisWeek()
  }
})
</script>

<style scoped>
.week-page {
  background: #ffffff;
}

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

/* table 外框 */
.schedule-wrap {
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  overflow: hidden;
}

/* 表頭 */
.schedule-table :deep(thead th) {
  background: #f3f4f6;
  font-weight: 700;
  font-size: 16px;
  border-right: 1px solid rgba(255, 255, 255, 0.35);
  padding: 10px 12px;
  white-space: nowrap;
}

/* 欄寬 */
.th-bed {
  width: 140px;
}
.th-day {
  width: 140px;
}
.th-brand {
  width: 260px;
}

/* 內容列 */
.schedule-table :deep(tbody td) {
  padding: 0;
  height: 44px;
  border-right: 1px solid #e5e7eb;
  border-top: 1px solid #e5e7eb;
}

.row-blue :deep(td) {
  background: #f3f4f6;
}

/* 左側床/機型 */
.td-bed {
  padding: 0 10px !important;
}
.bed-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
}
.bed-no {
  font-weight: 800;
  font-size: 16px;
  min-width: 44px;
}
.bed-type {
  font-weight: 800;
  font-size: 14px;
}

/* 右側品牌 */
.td-brand {
  padding: 0 12px !important;
}
.brand-text {
  font-weight: 800;
  color: #000;
}

/* slot */
.td-slot {
  padding: 0 !important;
}
.slot {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.slot-empty {
  width: 100%;
  height: 100%;
}

/* 可拖拉的人名 chip */
.person-chip {
  cursor: grab;
  user-select: none;
  font-weight: 700;
  color: #0b2c7a;
  padding: 6px 10px;
  border-radius: 4px;
}
.person-chip:active {
  cursor: grabbing;
}

.hint {
  font-size: 13px;
}
</style>
