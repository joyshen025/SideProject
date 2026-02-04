<!-- SchedulingSearch.vue -->
<template>
  <q-page class="q-pa-md scheduling-search">
    <!-- 上方查詢列 -->
    <div class="search-bar">
      <div class="row items-center q-col-gutter-sm">
        <div class="col-auto row items-center no-wrap">
          <div class="label">姓名:</div>
          <q-input
            v-model="filters.name"
            dense
            outlined
            class="w-180"
            placeholder="請輸入姓名"
            clearable
          />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label">身份證號:</div>
          <q-input
            v-model="filters.personId"
            dense
            outlined
            class="w-220"
            placeholder="請輸入身份證號"
            clearable
          />
        </div>

        <q-space />

        <div class="col-auto row items-center no-wrap">
          <q-btn
            color="primary"
            unelevated
            icon="search"
            label="尋找"
            class="q-mr-sm"
            @click="onSearch"
          />
          <q-btn
            color="grey-7"
            unelevated
            icon="restart_alt"
            label="重置"
            class="q-mr-sm"
            @click="onReset"
          />
          <q-btn
            color="grey-4"
            text-color="grey-9"
            unelevated
            icon="event"
            label="排班"
            @click="onGoSchedule"
          />
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-wrap">
      <q-table
        flat
        bordered
        :rows="rows"
        :columns="columns"
        row-key="Seq"
        :rows-per-page-options="[10, 20, 50]"
        :pagination="pagination"
        @update:pagination="(p) => (pagination = p)"
        separator="cell"
        class="s-table"
      >
        <!-- header 置中 + 藍色底 -->
        <template #header="props">
          <q-tr :props="props" class="thead-tr">
            <q-th v-for="col in props.cols" :key="col.name" :props="props" class="thead-th">
              {{ col.label }}
            </q-th>
          </q-tr>
        </template>

        <!-- body -->
        <template #body="props">
          <q-tr :props="props" :class="props.rowIndex % 2 === 1 ? 'row-alt' : ''">
            <q-td key="Seq" :props="props" class="td-center">
              {{ props.row.Seq }}
            </q-td>
            <q-td key="ScheduleDate" :props="props" class="td-center">
              {{ props.row.ScheduleDate }}
            </q-td>
            <q-td key="Weekday" :props="props" class="td-center">
              {{ props.row.Weekday }}
            </q-td>
            <q-td key="Shift" :props="props" class="td-center">
              {{ props.row.Shift }}
            </q-td>
            <q-td key="Floor" :props="props" class="td-center">
              {{ props.row.Floor }}
            </q-td>
            <q-td key="Area" :props="props" class="td-center">
              {{ props.row.Area }}
            </q-td>
            <q-td key="BedNo" :props="props" class="td-center">
              {{ props.row.BedNo }}
            </q-td>
            <q-td key="Name" :props="props" class="td-center">
              {{ props.row.Name }}
            </q-td>
          </q-tr>
        </template>

        <template #no-data>
          <div class="q-pa-md text-grey-7">查無資料</div>
        </template>
      </q-table>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const filters = ref({
  name: '',
  personId: '',
})

const columns = [
  { name: 'Seq', label: '序號', field: 'Seq', align: 'center', sortable: true },
  {
    name: 'ScheduleDate',
    label: '排班日期',
    field: 'ScheduleDate',
    align: 'center',
    sortable: true,
  },
  { name: 'Weekday', label: '星期', field: 'Weekday', align: 'center', sortable: true },
  { name: 'Shift', label: '時段', field: 'Shift', align: 'center', sortable: true },
  { name: 'Floor', label: '樓層', field: 'Floor', align: 'center', sortable: true },
  { name: 'Area', label: '區', field: 'Area', align: 'center', sortable: true },
  { name: 'BedNo', label: '床號', field: 'BedNo', align: 'center', sortable: true },
  { name: 'Name', label: '姓名', field: 'Name', align: 'center', sortable: true },
]

const pagination = ref({
  page: 1,
  rowsPerPage: 10,
  sortBy: 'Seq',
  descending: false,
})

/**
 * ✅ 先用假資料示範（照你圖）
 * 你接 API 後，把 onSearch 裡改成打 API 再塞 rows.value 就好
 */
const rows = ref([
  {
    Seq: 1,
    ScheduleDate: '2025-12-29',
    Weekday: '周一',
    Shift: '下午',
    Floor: '2',
    Area: 'A',
    BedNo: '208',
    Name: '劉秀麗',
  },
  {
    Seq: 2,
    ScheduleDate: '2025-12-31',
    Weekday: '周三',
    Shift: '下午',
    Floor: '2',
    Area: 'A',
    BedNo: '208',
    Name: '劉秀麗',
  },
  {
    Seq: 3,
    ScheduleDate: '2026-01-02',
    Weekday: '周五',
    Shift: '下午',
    Floor: '2',
    Area: 'A',
    BedNo: '208',
    Name: '劉秀麗',
  },
  {
    Seq: 4,
    ScheduleDate: '2026-01-05',
    Weekday: '周一',
    Shift: '下午',
    Floor: '2',
    Area: 'A',
    BedNo: '208',
    Name: '劉秀麗',
  },
  {
    Seq: 5,
    ScheduleDate: '2026-01-07',
    Weekday: '周三',
    Shift: '下午',
    Floor: '2',
    Area: 'A',
    BedNo: '208',
    Name: '劉秀麗',
  },
  {
    Seq: 6,
    ScheduleDate: '2026-01-09',
    Weekday: '周五',
    Shift: '下午',
    Floor: '2',
    Area: 'A',
    BedNo: '208',
    Name: '劉秀麗',
  },
])

const onSearch = async () => {
  // TODO: 你接 API 就改這裡
  // const res = await api.get(...)
  // rows.value = res.data

  $q.notify({ type: 'info', message: '已搜尋（示範）', position: 'top' })
}

const onReset = () => {
  filters.value.name = ''
  filters.value.personId = ''
  $q.notify({ type: 'info', message: '已重置', position: 'top' })
}

const onGoSchedule = () => {}
</script>

<style scoped>
.search-bar {
  padding: 10px 12px;
  margin-bottom: 10px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.label {
  font-weight: 900;
  color: #111827;
  margin-right: 6px;
}

/* 寬度小工具 */
.w-180 {
  width: 180px;
}
.w-220 {
  width: 220px;
}

/* 表格外框 */

.thead-tr {
  background: #f3f4f6;
}
.thead-th {
  font-weight: 900;
  text-align: center;
}

/* 內容列：交錯底色 */
.row-alt {
  background: #eef3f7;
}

/* 內容置中 */
.td-center {
  text-align: center;
  font-weight: 700;
}

/* q-table 細節 */
.s-table :deep(.q-table__middle) {
  overflow: auto;
}

.s-table :deep(th),
.s-table :deep(td) {
  border-color: #dbe5ef;
}
</style>
