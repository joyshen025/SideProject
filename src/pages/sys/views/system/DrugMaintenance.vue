<template>
  <q-page class="q-pa-md">
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">分類</div>
          <q-select
            v-model="selectedCategory"
            :options="categoryOptions"
            dense
            outlined
            emit-value
            map-options
            class="w-260"
            @update:model-value="onCategoryChange"
          />
        </div>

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
            class="q-mr-sm"
            :disable="!dirty"
            @click="onCancel"
          />

          <q-btn
            color="negative"
            outline
            icon="remove_circle"
            label="匯出藥品品項"
            @click="onExport"
          />
        </div>
      </div>
    </div>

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
      <!-- 序 -->
      <template #body-cell-index="props">
        <q-td :props="props" class="text-right">
          {{ getRowIndex(props.rowIndex) }}
        </q-td>
      </template>

      <!-- 分類 -->
      <template #body-cell-category="props">
        <q-td :props="props">
          {{ props.row.category }}
        </q-td>
      </template>

      <!-- 名稱 -->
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

      <!-- 代碼 -->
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

      <!-- 簡碼 -->
      <template #body-cell-shortCode="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.shortCode"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 簡稱 -->
      <template #body-cell_shortName="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.shortName"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 中文名稱 -->
      <template #body-cell-zhName="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.zhName"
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

      <!-- 給付類別 -->
      <template #body-cell-payType="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.payType"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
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
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const categoryOptions = [
  { label: '藥品', value: '藥品' },
  { label: '耗材', value: '耗材' },
  { label: '其他', value: '其他' },
]
const selectedCategory = ref('藥品')

const columns = [
  { name: 'index', label: '序', field: 'index', align: 'right', style: 'width: 60px' },
  { name: 'category', label: '分類', field: 'category', align: 'left', style: 'width: 90px' },
  { name: 'name', label: '名稱', field: 'name', align: 'left', classes: 'col-name' },
  { name: 'code', label: '代碼', field: 'code', align: 'left', style: 'width: 140px' },
  { name: 'shortCode', label: '簡碼', field: 'shortCode', align: 'left', style: 'width: 110px' },
  { name: 'shortName', label: '簡稱', field: 'shortName', align: 'left', classes: 'col-shortname' },
  { name: 'zhName', label: '中文名稱', field: 'zhName', align: 'left', classes: 'col-zhname' },
  { name: 'enabled', label: '使用', field: 'enabled', align: 'center', style: 'width: 90px' },
  { name: 'payType', label: '給付類別', field: 'payType', align: 'left', style: 'width: 140px' },
]

const pagination = ref({ page: 1, rowsPerPage: 10 })
const perPageOptions = [
  { label: '每頁 10 筆', value: 10 },
  { label: '每頁 20 筆', value: 20 },
  { label: '每頁 50 筆', value: 50 },
  { label: '每頁 100 筆', value: 100 },
]

const rows = ref([
  {
    id: 1,
    category: '藥品',
    name: 'DECAN TABLETS YUNG SHIN',
    code: 'AC10168100',
    shortCode: 'ODEC',
    shortName: 'Dexamethasone 0.75mg',
    zhName: '特佳錠',
    enabled: true,
    payType: '健保申報',
  },
  {
    id: 2,
    category: '藥品',
    name: 'CLOMAZOLE VAG. 100MG/ TAB.',
    code: 'A023169500',
    shortCode: 'ECLO',
    shortName: 'Clomazole vag. 100mg',
    zhName: '克黴樂陰道錠0.1公克',
    enabled: true,
    payType: '健保申報',
  },
])

const dirty = ref(false)
let snapshot = JSON.stringify(rows.value)

const markDirty = () => {
  dirty.value = true
}

const filteredRows = computed(() => {
  const c = selectedCategory.value
  if (!c) return rows.value
  return rows.value.filter((r) => r.category === c)
})

const getRowIndex = (rowIndexInPage) => {
  const start = (pagination.value.page - 1) * pagination.value.rowsPerPage
  return start + rowIndexInPage + 1
}

const onPerPageChange = () => {
  pagination.value.page = 1
}

const onCategoryChange = () => {
  pagination.value.page = 1
}

const onAdd = () => {
  const maxId = rows.value.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0)
  const nextId = maxId + 1

  rows.value.unshift({
    id: nextId,
    category: selectedCategory.value || '藥品',
    name: '',
    code: '',
    shortCode: '',
    shortName: '',
    zhName: '',
    enabled: true,
    payType: '',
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

const onExport = () => {
  $q.notify({
    type: 'info',
    message: '匯出（示範）',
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

.label {
  color: #374151;
  font-size: 18px;
  font-weight: 700;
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

.cell-input :deep(.q-field__control) {
  height: 32px;
}
.cell-input :deep(input) {
  font-size: 16px;
}

.simple-table :deep(.col-name) {
  min-width: 260px;
}
.simple-table :deep(.col-shortname) {
  min-width: 220px;
}
.simple-table :deep(.col-zhname) {
  min-width: 220px;
}
</style>
