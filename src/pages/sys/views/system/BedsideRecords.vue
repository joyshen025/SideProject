<template>
  <q-page class="q-pa-md">
    <!-- Top bar (改成：病床篩選) -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="col row items-center q-col-gutter-xl">
          <!-- 樓層 -->
          <div class="col-auto row items-center no-wrap">
            <div class="label q-mr-xs">樓層</div>
            <q-select
              v-model="filters.floor"
              :options="floorOptions"
              dense
              outlined
              emit-value
              map-options
              clearable
              class="w-140"
            />
          </div>

          <!-- 區 -->
          <div class="col-auto row items-center no-wrap">
            <div class="label q-mr-xs">區</div>
            <q-select
              v-model="filters.area"
              :options="areaOptions"
              dense
              outlined
              emit-value
              map-options
              clearable
              class="w-140"
            />
          </div>

          <!-- 陽 -->
          <div class="col-auto row items-center no-wrap">
            <div class="label q-mr-xs">陽</div>
            <q-checkbox v-model="filters.sun" dense @update:model-value="markDirty" />
          </div>

          <!-- 床號 -->
          <div class="col-auto row items-center no-wrap">
            <div class="label q-mr-xs">床號</div>
            <q-input
              v-model="filters.bedNo"
              dense
              outlined
              clearable
              class="w-160"
              @update:model-value="markDirty"
            />
          </div>

          <!-- 品牌 -->
          <div class="col-auto row items-center no-wrap">
            <div class="label q-mr-xs">品牌</div>
            <q-select
              v-model="filters.brand"
              :options="brandOptions"
              dense
              outlined
              emit-value
              map-options
              clearable
              class="w-260"
              @update:model-value="markDirty"
            />
          </div>

          <!-- 機器 -->
          <div class="col-auto row items-center no-wrap">
            <div class="label q-mr-xs">機器</div>
            <q-select
              v-model="filters.machine"
              :options="machineOptions"
              dense
              outlined
              emit-value
              map-options
              clearable
              class="w-140"
              @update:model-value="markDirty"
            />
          </div>
        </div>

        <q-space />

        <!-- 右側按鈕（保留模板） -->
        <div class="col-auto row items-center no-wrap">
          <q-btn
            color="primary"
            outline
            icon="search"
            label="查詢"
            class="q-mr-sm"
            @click="onSearch"
          />
        </div>
      </div>
    </div>

    <!-- Table（只要 3 欄：身分證號/姓名/透析日期） -->
    <q-table
      flat
      bordered
      :rows="filteredRows"
      :columns="columns"
      row-key="id"
      separator="horizontal"
      v-model:pagination="pagination"
      :rows-per-page-options="[10, 20, 50, 100]"
      class="simple-table"
    >
      <!-- 身分證號 -->
      <template #body-cell-personId="props">
        <q-td :props="props" class="text-left">
          {{ props.row.personId }}
        </q-td>
      </template>

      <!-- 姓名 -->
      <template #body-cell-name="props">
        <q-td :props="props" class="text-left">
          {{ props.row.name }}
        </q-td>
      </template>

      <!-- 透析日期 -->
      <template #body-cell-dialysisDate="props">
        <q-td :props="props" class="text-left">
          {{ props.row.dialysisDate }}
        </q-td>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-pa-md text-grey-7">查無資料</div>
      </template>

      <!-- 分頁（沿用模板） -->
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
            style="width: 130px"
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
import { computed, ref } from 'vue'
// import { useQuasar } from 'quasar'

// const $q = useQuasar()

/** 上方：病床篩選條件 */
const filters = ref({
  floor: '',
  area: '',
  sun: false,
  bedNo: '',
  brand: '',
  machine: '',
})

/** 篩選選項（你接 API 時換掉） */
const floorOptions = [
  { label: '全部', value: '' },
  { label: '2', value: '2' },
  { label: '3', value: '3' },
]

const areaOptions = [
  { label: '全部', value: '' },
  { label: 'A', value: 'A' },
  { label: 'B', value: 'B' },
]

const brandOptions = [
  { label: '全部', value: '' },
  { label: 'FMC（費森尤斯）', value: 'FMC（費森尤斯）' },
]

const machineOptions = [
  { label: '全部', value: '' },
  { label: 'HD', value: 'HD' },
  { label: 'HDF', value: 'HDF' },
]

/** 下面表格欄位：只留 3 欄 */
const columns = [
  { name: 'personId', label: '身分證號', field: 'personId', align: 'left' },
  { name: 'name', label: '姓名', field: 'name', align: 'left' },
  { name: 'dialysisDate', label: '透析日期', field: 'dialysisDate', align: 'left' },
]

/** 分頁 */
const pagination = ref({
  page: 1,
  rowsPerPage: 10,
})
const perPageOptions = [
  { label: '每頁 10 筆', value: 10 },
  { label: '每頁 20 筆', value: 20 },
  { label: '每頁 50 筆', value: 50 },
  { label: '每頁 100 筆', value: 100 },
]

/**
 * 假資料 rows
 * ✅ 注意：這裡 rows 代表「使用紀錄」，
 * 但我也把床位欄位一起塞進去，才能用上面的條件篩選。
 */
const rows = ref([
  {
    id: 1,
    // 床條件（用來 filter）
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '208',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',

    // 顯示欄位
    personId: 'Q201089305',
    name: '劉秀麗',
    dialysisDate: '2018-12-26',
  },
  {
    id: 2,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '209',
    brand: 'FMC（費森尤斯）',
    machine: 'HDF',
    personId: 'H200087365',
    name: '楊慧珠',
    dialysisDate: '2018-12-25',
  },
])


/** 前端篩選：依你的 6 個條件過濾使用紀錄 rows */
const filteredRows = computed(() => {
  const f = filters.value
  const bedNo = String(f.bedNo || '').trim()

  return rows.value.filter((r) => {
    if (f.floor && r.floor !== f.floor) return false
    if (f.area && r.area !== f.area) return false
    // 陽：只有勾選時才限制為 true；沒勾選＝不限制
    if (f.sun === true && r.sun !== true) return false
    if (bedNo && !String(r.bedNo || '').includes(bedNo)) return false
    if (f.brand && r.brand !== f.brand) return false
    if (f.machine && r.machine !== f.machine) return false
    return true
  })
})

</script>

<style scoped>
/* ✅ 延用你原本風格 */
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
.w-160 {
  width: 160px;
}
.w-260 {
  width: 260px;
}

.simple-table :deep(thead th) {
  font-size: 16px;
  background: #f3f4f6;
  color: #111827;
  font-weight: 700;
}

.simple-table :deep(tbody tr:nth-child(even)) {
  background: #fafafa;
}
</style>
