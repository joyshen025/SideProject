<template>
  <q-page class="q-pa-md">
    <!-- Top bar (simple) -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="text-weight-medium text-[18px]">{{ displayDate }}</div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">樓層</div>
          <q-select
            v-model="filters.floor"
            :options="floorOptions"
            dense
            outlined
            emit-value
            map-options
            class="w-[120px]"
          />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">床區</div>
          <q-select
            v-model="filters.bedArea"
            :options="bedAreaOptions"
            dense
            outlined
            emit-value
            map-options
            class="w-120"
          />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">時段</div>
          <q-select
            v-model="filters.shift"
            :options="shiftOptions"
            dense
            outlined
            emit-value
            map-options
            class="w-120"
          />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">姓名</div>
          <q-input
            v-model="filters.keyword"
            dense
            outlined
            placeholder="可直接進行刷卡"
            class="w-260"
            @keydown.enter="onSearch"
          />
        </div>

        <q-space />

        <div class="col-auto">
          <q-btn
            color="primary"
            outline
            icon="search"
            label="查詢"
            class="q-mr-sm"
            @click="onSearch"
          />
          <q-btn color="primary" outline icon="print" label="列印" @click="onPrint" />
        </div>
      </div>
    </div>

    <!-- Table -->
    <q-table
      flat
      bordered
      :rows="filteredRows"
      :columns="columns"
      row-key="id"
      separator="horizontal"
      v-model:pagination="pagination"
      :rows-per-page-options="[5, 10, 20, 50]"
      class="simple-table"
    >
      <template #body-cell-checkedIn="{ col, row }">
        <q-td key="checkedIn" :props="{ col, row }" class="text-center">
          {{ row.checkedIn ? '' : '✓' }}
        </q-td>
      </template>

      <template #body-cell-started="{ col, row }">
        <q-td key="started" :props="{ col, row }" class="text-center">
          {{ row.started ? '' : '✓' }}
        </q-td>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-pa-md text-grey-7">查無資料</div>
      </template>

      <template #pagination="scope">
        <div class="row items-center justify-end q-gutter-sm full-width q-pa-sm">
          <div class="text-grey-7">第 {{ scope.pagination.page }} / {{ scope.pagesNumber }} 頁</div>

          <q-select
            dense
            outlined
            emit-value
            map-options
            :options="perPageOptions"
            v-model="pagination.rowsPerPage"
            style="width: 110px"
          />

          <q-btn
            dense
            outline
            label="上一頁"
            :disable="scope.isFirstPage"
            @click="scope.prevPage"
          />
          <q-btn dense outline label="下一頁" :disable="scope.isLastPage" @click="scope.nextPage" />
        </div>
      </template>
    </q-table>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const displayDate = computed(() => '2025-12-23 星期二')

const filters = ref({
  floor: '2F',
  bedArea: 'all',
  shift: 'pm',
  keyword: '',
})

const floorOptions = [
  { label: '2樓', value: '2F' },
  { label: '3樓', value: '3F' },
]
const bedAreaOptions = [
  { label: '全區', value: 'all' },
  { label: 'A區', value: 'A' },
  { label: 'B區', value: 'B' },
]
const shiftOptions = [
  { label: '上午', value: 'am' },
  { label: '下午', value: 'pm' },
  { label: '晚上', value: 'night' },
]

const columns = [
  { name: 'zone', label: '區', field: 'zone', align: 'left' },
  { name: 'bedNo', label: '床號', field: 'bedNo', align: 'left' },
  { name: 'dialyzerModel', label: '透析器型號', field: 'dialyzerModel', align: 'left' },
  { name: 'dialysisType', label: '透析方式', field: 'dialysisType', align: 'left' },
  { name: 'status', label: '狀態', field: 'status', align: 'left' },
  { name: 'name', label: '姓名', field: 'name', align: 'left' },
  { name: 'gender', label: '性別', field: 'gender', align: 'left' },
  { name: 'height', label: '身高', field: 'height', align: 'left' },
  { name: 'weight', label: '體重', field: 'weight', align: 'left' },
  { name: 'checkedIn', label: '已報到', field: 'checkedIn', align: 'center' },
  { name: 'started', label: '開機', field: 'started', align: 'center' },
]

const pagination = ref({
  page: 1,
  rowsPerPage: 10,
})

const perPageOptions = [
  { label: '每頁 5 筆', value: 5 },
  { label: '每頁 10 筆', value: 10 },
  { label: '每頁 20 筆', value: 20 },
  { label: '每頁 50 筆', value: 50 },
]

const rows = ref([
  {
    id: 1,
    zone: 'B',
    bedNo: '202',
    dialyzerModel: 'F100S',
    dialysisType: 'HD',
    status: '正常',
    name: '游長壽',
    gender: '男',
    height: null,
    weight: null,
    checkedIn: false,
    started: false,
  },
  {
    id: 2,
    zone: 'B',
    bedNo: '205',
    dialyzerModel: 'FX800',
    dialysisType: 'HD',
    status: '正常',
    name: '陳鎮川',
    gender: '男',
    height: null,
    weight: null,
    checkedIn: false,
    started: false,
  },
  {
    id: 3,
    zone: 'A',
    bedNo: '208',
    dialyzerModel: 'FX800',
    dialysisType: 'HD',
    status: '正常',
    name: '呂福錫',
    gender: '男',
    height: null,
    weight: null,
    checkedIn: false,
    started: false,
  },
  {
    id: 4,
    zone: 'A',
    bedNo: '210',
    dialyzerModel: 'FX1000',
    dialysisType: 'HD',
    status: '正常',
    name: '王明宗',
    gender: '男',
    height: null,
    weight: null,
    checkedIn: false,
    started: false,
  },
  {
    id: 5,
    zone: 'A',
    bedNo: '211',
    dialyzerModel: 'R-18L',
    dialysisType: 'HDF',
    status: '正常',
    name: '張阿火',
    gender: '男',
    height: null,
    weight: null,
    checkedIn: false,
    started: false,
  },
])

const filteredRows = computed(() => {
  const kw = (filters.value.keyword || '').trim()
  return rows.value.filter((r) => {
    const matchArea = filters.value.bedArea === 'all' ? true : r.zone === filters.value.bedArea
    const matchKw = !kw ? true : (r.name || '').includes(kw) || (r.bedNo || '').includes(kw)
    return matchArea && matchKw
  })
})

watch(
  () => [filters.value.floor, filters.value.bedArea, filters.value.shift, filters.value.keyword],
  () => {
    pagination.value.page = 1
  },
)

const onSearch = () => {
  console.log('search', filters.value)
}

const onPrint = () => {
  console.log('print')
}
</script>

<style scoped>
.toolbar {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.label {
  color: #374151;
  font-size: 20px;
  font-weight: 700;
}

.w-120 {
  width: 120px;
}
.w-260 {
  width: 260px;
}

.simple-table :deep(thead th) {
  font-size: 18px;
  background: #f3f4f6;
  color: #111827;
  font-weight: 700;
}

.row-alt {
  background: #fafafa;
}
</style>
