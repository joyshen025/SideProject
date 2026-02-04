<template>
  <q-page class="q-pa-md">
    <!-- Top bar -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">使用授權</div>
          <q-select
            v-model="selectedPermission"
            :options="permissionOptions"
            dense
            outlined
            emit-value
            map-options
            class="w-260"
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
      :rows="filteredRows"
      :columns="columns"
      row-key="id"
      separator="horizontal"
      v-model:pagination="pagination"
      :rows-per-page-options="[10, 20, 50, 100]"
      class="simple-table"
    >
      <!-- 代碼 -->
      <template #body-cell-code="props">
        <q-td :props="props" class="text-left">
          {{ props.row.code }}
        </q-td>
      </template>

      <!-- 姓名 -->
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

      <!-- 帳號 -->
      <template #body-cell-account="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.account"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 密碼（鎖頭 + 星號） -->
      <template #body-cell-password="props">
        <q-td :props="props" class="text-left">
          <div class="row items-center no-wrap">
            <q-icon name="lock" size="18px" class="q-mr-sm text-grey-7" />
            <span class="text-grey-8">{{ maskPassword(props.row.password) }}</span>
          </div>
        </q-td>
      </template>

      <!-- 使用授權 -->
      <template #body-cell-permission="props">
        <q-td :props="props">
          <q-select
            v-model="props.row.permission"
            :options="permissionOptions"
            dense
            borderless
            emit-value
            map-options
            class="cell-select"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 使用（勾勾） -->
      <template #body-cell-enabled="props">
        <q-td :props="props" class="text-center">
          <q-checkbox v-model="props.row.enabled" dense @update:model-value="markDirty" />
        </q-td>
      </template>

      <!-- 身份字號 -->
      <template #body-cell-personId="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.personId"
            dense
            borderless
            class="cell-input"
            @update:model-value="markDirty"
          />
        </q-td>
      </template>

      <!-- 聯絡方式 -->
      <template #body-cell-contact="props">
        <q-td :props="props">
          <q-input
            v-model="props.row.contact"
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

/** 上方：使用授權下拉 */
const permissionOptions = [
  { label: '選擇一個使用授權', value: '' },
  { label: '主任', value: '主任' },
  { label: '護理長', value: '護理長' },
  { label: '護士', value: '護士' },
]

const selectedPermission = ref('') // 篩選用：空值 = 全部

/** 表格欄位 */
const columns = [
  { name: 'code', label: '代碼', field: 'code', align: 'left' },
  { name: 'name', label: '姓名', field: 'name', align: 'left' },
  { name: 'account', label: '帳號', field: 'account', align: 'left' },
  { name: 'password', label: '密碼', field: 'password', align: 'left' },
  { name: 'permission', label: '使用授權', field: 'permission', align: 'left' },
  { name: 'enabled', label: '使用', field: 'enabled', align: 'center' },
  { name: 'personId', label: '身份字號', field: 'personId', align: 'left' },
  { name: 'contact', label: '聯絡方式', field: 'contact', align: 'left' },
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

/** 假資料（你接 API 時換掉 rows 即可） */
const rows = ref([
  {
    id: 2,
    code: 2,
    name: 'cc',
    account: 'cc',
    password: '12345678',
    permission: '主任',
    enabled: true,
    personId: 'A123456789',
    contact: '連絡電話: 0939599110',
  },
  {
    id: 3,
    code: 3,
    name: '卓惠瑜',
    account: '0001',
    password: '12345678',
    permission: '護理長',
    enabled: true,
    personId: '',
    contact: '',
  },
  {
    id: 4,
    code: 4,
    name: '劉怡君',
    account: '0007',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '',
  },
  {
    id: 5,
    code: 5,
    name: '吳素真',
    account: '0005',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '連絡電話: 0939599111',
  },
  {
    id: 6,
    code: 6,
    name: '林碧瑩',
    account: '0009',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '',
  },
  {
    id: 7,
    code: 7,
    name: '洪麗芬',
    account: '0003',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '',
  },
  {
    id: 8,
    code: 8,
    name: '董慧雯',
    account: '0011',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '',
  },
  {
    id: 9,
    code: 9,
    name: '涂嘉卿',
    account: '0015',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '',
  },
  {
    id: 10,
    code: 10,
    name: '黃凱鈴',
    account: '0071',
    password: '12345678',
    permission: '護士',
    enabled: true,
    personId: '',
    contact: '連絡電話: 0939599112',
  },
])

/** 編輯狀態（用來控制 保存/取消按鈕） */
const dirty = ref(false)
let snapshot = JSON.stringify(rows.value)

const markDirty = () => {
  dirty.value = true
}

/** 篩選：上方使用授權下拉 */
const filteredRows = computed(() => {
  const p = selectedPermission.value
  if (!p) return rows.value
  return rows.value.filter((r) => r.permission === p)
})

/** 密碼顯示：星號 */
const maskPassword = (pwd) => {
  if (!pwd) return ''
  const n = String(pwd).length
  return '*'.repeat(Math.max(6, Math.min(n, 10)))
}

/** 新增：插入一筆在最上面 */
const onAdd = () => {
  const maxId = rows.value.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0)
  const nextId = maxId + 1

  rows.value.unshift({
    id: nextId,
    code: nextId,
    name: '',
    account: '',
    password: '12345678',
    permission: '',
    enabled: true,
    personId: '',
    contact: '',
  })

  // 新增後回到第一頁比較直覺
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
/* ✅ 沿用你前面那套乾淨樣式 */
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

/* 斑馬紋（用 q-table 內建 row-class 也行，但這邊用 :deep 比較省事） */
.simple-table :deep(tbody tr:nth-child(even)) {
  background: #fafafa;
}

/* 表格內 borderless input 看起來像原系統那種「直接編輯」 */
.cell-input :deep(.q-field__control),
.cell-select :deep(.q-field__control) {
  height: 32px;
}
.cell-input :deep(input) {
  font-size: 16px;
}
</style>
