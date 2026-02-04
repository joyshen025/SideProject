<template>
  <q-page class="q-pa-md">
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
          {{ getRowIndex(props.rowIndex) }}
        </q-td>
      </template>

      <!-- 透析器代碼 -->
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

      <!-- 透析器名稱 -->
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

      <!-- 使用 -->
      <template #body-cell-enabled="props">
        <q-td :props="props" class="text-center">
          <q-checkbox v-model="props.row.enabled" dense @update:model-value="markDirty" />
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
            style="width: 130px"
            @update:model-value="onPerPageChange"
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
import {  ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const columns = [
  { name: 'index', label: '序', field: 'index', align: 'right' },
  { name: 'code', label: '透析器代碼', field: 'code', align: 'left' },
  { name: 'name', label: '透析器名稱', field: 'name', align: 'left' },
  { name: 'enabled', label: '使用', field: 'enabled', align: 'center' },
]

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

const rows = ref([
  { id: 1, code: 'HT000000001', name: '愛丁格', enabled: true },
  { id: 2, code: 'HT000000002', name: 'SafeLine (HDF)', enabled: true },
])

const dirty = ref(false)
let snapshot = JSON.stringify(rows.value)

const markDirty = () => {
  dirty.value = true
}

const getRowIndex = (rowIndexInPage) => {
  const start = (pagination.value.page - 1) * pagination.value.rowsPerPage
  return start + rowIndexInPage + 1
}

const onPerPageChange = () => {
  pagination.value.page = 1
}

const onAdd = () => {
  const maxId = rows.value.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0)
  const nextId = maxId + 1

  rows.value.unshift({
    id: nextId,
    code: '',
    name: '',
    enabled: true,
  })

  pagination.value.page = 1
  dirty.value = true
}

const onSave = async () => {
  snapshot = JSON.stringify(rows.value)
  dirty.value = false

  $q.notify({
    type: 'positive',
    message: '已保存（示範）',
    position: 'top',
  })
}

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
