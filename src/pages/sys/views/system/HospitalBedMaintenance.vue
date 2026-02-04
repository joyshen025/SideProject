<template>
  <q-page class="q-pa-md">
    <!-- Top Bar -->
    <div class="topbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="col-auto row items-center no-wrap">
          <div class="stat-label q-mr-xs">總床位數:</div>
          <q-input dense outlined readonly class="stat-input" :model-value="totalBeds" />
        </div>

        <div class="col-auto row items-center no-wrap q-ml-md">
          <div class="stat-label q-mr-xs">目前總床位數:</div>
          <q-input dense outlined readonly class="stat-input" :model-value="enabledBeds" />
        </div>

        <q-space />

        <div class="col-auto row items-center no-wrap">
          <q-btn
            color="positive"
            outline
            icon="add_circle"
            label="添加"
            class="q-mr-sm"
            @click="onAdd"
          />
          <q-btn
            color="positive"
            outline
            icon="check_circle"
            label="保存"
            class="q-mr-sm"
            :disable="!dirty"
            @click="onSave"
          />
          <q-btn
            color="negative"
            outline
            icon="cancel"
            label="取消"
            :disable="!dirty"
            @click="onCancel"
          />
        </div>
      </div>
    </div>

    <!-- Table -->
    <q-table
      flat
      bordered
      :rows="rows"
      :columns="columns"
      row-key="id"
      separator="horizontal"
      v-model:pagination="pagination"
      :rows-per-page-options="[10, 20, 50, 100]"
      class="simple-table"
    >
      <!-- 序 -->
      <template #body-cell-index="props">
        <q-td :props="props" class="text-right">
          {{ props.rowIndex + 1 }}
        </q-td>
      </template>

      <!-- 樓層 -->
      <template #body-cell-floor="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.floor"
            dense
            borderless
            class="cell-input w-60"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 區 -->
      <template #body-cell-area="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.area"
            dense
            borderless
            class="cell-input w-60"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 陽 -->
      <template #body-cell-sun="props">
        <q-td :props="props" class="text-center">
          <q-checkbox v-model="props.row.sun" dense @update:model-value="markDirty" />
        </q-td>
      </template>

      <!-- 床號 -->
      <template #body-cell-bedNo="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.bedNo"
            dense
            borderless
            class="cell-input w-90"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 品牌 -->
      <template #body-cell-brand="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.brand"
            dense
            borderless
            class="cell-input w-220"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 機器 -->
      <template #body-cell-machine="props">
        <q-td :props="props">
          <q-select
            v-model="props.row.machine"
            :options="machineOptions"
            dense
            borderless
            emit-value
            map-options
            options-dense
            class="cell-select w-90"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- Com -->
      <template #body-cell-com="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.com"
            dense
            borderless
            class="cell-input w-90"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 使用 -->
      <template #body-cell-enabled="props">
        <q-td :props="props" class="text-center">
          <q-checkbox v-model="props.row.enabled" dense @update:model-value="markDirty" />
        </q-td>
      </template>

      <!-- 刪除 -->
      <template #body-cell-delete="props">
        <q-td :props="props" class="text-center">
          <q-btn
            round
            dense
            size="sm"
            color="negative"
            icon="close"
            @click="onDelete(props.rowIndex)"
          />
        </q-td>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-pa-md text-grey-7">查無資料</div>
      </template>

      <!-- 分頁（維持你習慣的上一頁/下一頁） -->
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
import { useQuasar } from 'quasar'

const $q = useQuasar()

/** 機器選項（照你圖 HD/HDF） */
const machineOptions = [
  { label: 'HD', value: 'HD' },
  { label: 'HDF', value: 'HDF' },
]

/** 欄位 */
const columns = [
  { name: 'index', label: '序', field: 'index', align: 'right' },
  { name: 'floor', label: '樓層', field: 'floor', align: 'left' },
  { name: 'area', label: '區', field: 'area', align: 'left' },
  { name: 'sun', label: '陽', field: 'sun', align: 'center' },
  { name: 'bedNo', label: '床號', field: 'bedNo', align: 'left' },
  { name: 'brand', label: '品牌', field: 'brand', align: 'left' },
  { name: 'machine', label: '機器', field: 'machine', align: 'left' },
  { name: 'com', label: 'Com', field: 'com', align: 'left' },
  { name: 'enabled', label: '使用', field: 'enabled', align: 'center' },
  { name: 'delete', label: '', field: 'delete', align: 'center' },
]

/** 分頁 */
const pagination = ref({ page: 1, rowsPerPage: 10 })
const perPageOptions = [
  { label: '每頁 10 筆', value: 10 },
  { label: '每頁 20 筆', value: 20 },
  { label: '每頁 50 筆', value: 50 },
  { label: '每頁 100 筆', value: 100 },
]

/** rows（示範資料） */
const rows = ref([
  {
    id: 1,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '208',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '208',
    enabled: true,
  },
  {
    id: 2,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '209',
    brand: 'FMC（費森尤斯）',
    machine: 'HDF',
    com: '209',
    enabled: true,
  },
  {
    id: 3,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '210',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '210',
    enabled: true,
  },
  {
    id: 4,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '211',
    brand: 'FMC（費森尤斯）',
    machine: 'HDF',
    com: '211',
    enabled: true,
  },
  {
    id: 5,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '212',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '212',
    enabled: true,
  },
  {
    id: 6,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '213',
    brand: 'FMC（費森尤斯）',
    machine: 'HDF',
    com: '213',
    enabled: true,
  },
  {
    id: 7,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '215',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '215',
    enabled: true,
  },
  {
    id: 8,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '216',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '216',
    enabled: true,
  },
  {
    id: 9,
    floor: '2',
    area: 'A',
    sun: false,
    bedNo: '217',
    brand: 'FMC（費森尤斯）',
    machine: 'HDF',
    com: '217',
    enabled: true,
  },
  {
    id: 10,
    floor: '2',
    area: 'B',
    sun: true,
    bedNo: '201',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '201',
    enabled: true,
  },
  {
    id: 11,
    floor: '2',
    area: 'B',
    sun: true,
    bedNo: '202',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '202',
    enabled: true,
  },
  {
    id: 12,
    floor: '2',
    area: 'B',
    sun: true,
    bedNo: '203',
    brand: 'FMC（費森尤斯）',
    machine: 'HDF',
    com: '203',
    enabled: true,
  },
  {
    id: 13,
    floor: '2',
    area: 'B',
    sun: true,
    bedNo: '205',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '205',
    enabled: true,
  },
  {
    id: 14,
    floor: '2',
    area: 'B',
    sun: true,
    bedNo: '206',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '206',
    enabled: true,
  },
  {
    id: 15,
    floor: '2',
    area: 'B',
    sun: true,
    bedNo: '207',
    brand: 'FMC（費森尤斯）',
    machine: 'HD',
    com: '207',
    enabled: true,
  },
])

/** 統計（照你圖的兩個數字） */
const totalBeds = computed(() => rows.value.length)
const enabledBeds = computed(() => rows.value.filter((r) => r.enabled).length)

/** dirty / snapshot */
const dirty = ref(false)
let snapshot = JSON.stringify(rows.value)

const markDirty = () => {
  dirty.value = true
}

/** 新增：插到最上面 */
const onAdd = () => {
  const maxId = rows.value.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0)
  const nextId = maxId + 1

  rows.value.unshift({
    id: nextId,
    floor: '',
    area: '',
    sun: false,
    bedNo: '',
    brand: '',
    machine: 'HD',
    com: '',
    enabled: true,
  })

  pagination.value.page = 1
  dirty.value = true
}

/** 刪除 */
const onDelete = (rowIndex) => {
  $q.dialog({
    title: '確認刪除',
    message: '確定要刪除這筆床位資料？',
    cancel: true,
    persistent: true,
  }).onOk(() => {
    rows.value.splice(rowIndex, 1)
    dirty.value = true
  })
}

/** 保存（示範） */
const onSave = async () => {
  // TODO: 換成你的 API
  snapshot = JSON.stringify(rows.value)
  dirty.value = false

  $q.notify({
    type: 'positive',
    message: '已保存（示範）',
    position: 'top',
  })
}

/** 取消：回復保存前 */
const onCancel = () => {
  rows.value = JSON.parse(snapshot)
  dirty.value = false

  $q.notify({
    type: 'info',
    message: '已取消變更（回復）',
    position: 'top',
  })
}
</script>

<style scoped>
.topbar {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

.stat-label {
  color: #374151;
  font-size: 14px;
  font-weight: 700;
}

.stat-input {
  width: 70px;
}

/* 表格樣式（靠近你截圖那種清爽灰線） */
.simple-table :deep(thead th) {
  font-size: 14px;
  background: #ffffff;
  color: #111827;
  font-weight: 700;
  border-bottom: 1px solid #e5e7eb;
}

.simple-table :deep(tbody tr:nth-child(even)) {
  background: #fafafa;
}

.cell-input :deep(.q-field__control),
.cell-select :deep(.q-field__control) {
  height: 32px;
}

.w-60 {
  width: 60px;
}
.w-90 {
  width: 90px;
}
.w-220 {
  width: 220px;
}
</style>
