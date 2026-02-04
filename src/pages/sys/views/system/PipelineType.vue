<template>
  <q-page class="q-pa-md">
    <!-- Top bar -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <q-space />

        <div class="col-auto row items-center no-wrap">
          <q-btn color="primary" outline icon="add" label="添加" class="q-mr-sm" @click="onAdd" />
          <q-btn
            color="positive"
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
            icon="close"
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
          {{ (pagination.page - 1) * pagination.rowsPerPage + props.rowIndex + 1 }}
        </q-td>
      </template>

      <!-- 管路代碼 -->
      <template #body-cell-code="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.code"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 管路名稱 -->
      <template #body-cell-name="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.name"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 建立日期 -->
      <template #body-cell-createdAt="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.createdAt"
            dense
            borderless
            class="cell-input"
            placeholder="YYYY-MM-DD"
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
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

/** 表格欄位（照截圖） */
const columns = [
  { name: 'index', label: '序', field: 'index', align: 'right', headerStyle: 'width:70px' },
  { name: 'code', label: '管路代碼', field: 'code', align: 'left', headerStyle: 'width:160px' },
  { name: 'name', label: '管路名稱', field: 'name', align: 'left' },
  {
    name: 'createdAt',
    label: '建立日期',
    field: 'createdAt',
    align: 'left',
    headerStyle: 'width:140px',
  },
  { name: 'enabled', label: '使用', field: 'enabled', align: 'center', headerStyle: 'width:90px' },
]

/** 分頁 */
const pagination = ref({
  page: 1,
  rowsPerPage: 10,
})
const perPageOptions = [
  { label: '每頁 10 筆', value: 10 },
  { label: '每頁 15 筆', value: 15 },
  { label: '每頁 20 筆', value: 20 },
  { label: '每頁 50 筆', value: 50 },
  { label: '每頁 100 筆', value: 100 },
]

/** 假資料（你接 API 時換掉 rows 即可） */
const rows = ref([
  { id: 1, code: 'P000000001', name: '自體內瘻', createdAt: '2013-05-15', enabled: true },
  { id: 2, code: 'P000000002', name: '移植血管', createdAt: '2013-05-15', enabled: true },
  { id: 3, code: 'P000000003', name: '直接穿刺V-V', createdAt: '2015-08-13', enabled: true },
  { id: 4, code: 'P000000004', name: '直接穿刺A-V', createdAt: '2015-08-13', enabled: true },
  { id: 5, code: 'P000000005', name: '頸內V長期導管', createdAt: '2015-08-13', enabled: true },
  { id: 6, code: 'P000000006', name: '頸內V臨時導管', createdAt: '2015-08-13', enabled: true },
  { id: 7, code: 'P000000007', name: '頸外V長期導管', createdAt: '2015-08-13', enabled: true },
  { id: 8, code: 'P000000008', name: '頸外V臨時導管', createdAt: '2016-04-29', enabled: true },
  { id: 9, code: 'P000000009', name: '股V長期導管', createdAt: '2015-08-13', enabled: true },
  { id: 10, code: 'P000000010', name: '股V臨時導管', createdAt: '2015-08-13', enabled: true },
  { id: 11, code: 'P000000011', name: '臨時中心靜脈置管', createdAt: '2015-08-13', enabled: true },
  { id: 12, code: 'P000000012', name: '長期中心靜脈置管', createdAt: '2015-08-13', enabled: true },
  { id: 13, code: 'P000000019', name: '自體內瘻special', createdAt: '2015-12-01', enabled: true },
  { id: 14, code: 'P000000013', name: '人造血管', createdAt: '2016-04-29', enabled: true },
  { id: 15, code: 'P000000015', name: '中心靜脈長期導管', createdAt: '2016-04-29', enabled: true },
])

/** 編輯狀態（用來控制 保存/取消按鈕） */
const dirty = ref(false)
let snapshot = JSON.stringify(rows.value)

const markDirty = () => {
  dirty.value = true
}

/** 新增：插入一筆在最上面 */
const onAdd = () => {
  const maxId = rows.value.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0)
  const nextId = maxId + 1

  rows.value.unshift({
    id: nextId,
    code: '',
    name: '',
    createdAt: '',
    enabled: true,
  })

  pagination.value.page = 1
  dirty.value = true
}

/** 保存：示範（之後換成打 API） */
const onSave = async () => {
  // TODO: 你之後接 API -> await api.post(...)
  snapshot = JSON.stringify(rows.value)
  dirty.value = false

  $q.notify({
    type: 'positive',
    message: '已保存（示範）',
    position: 'top',
  })
}

/** 取消：回復到保存前的 snapshot */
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
.toolbar {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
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

.cell-input :deep(.q-field__control) {
  height: 32px;
}
.cell-input :deep(input) {
  font-size: 16px;
}
</style>
