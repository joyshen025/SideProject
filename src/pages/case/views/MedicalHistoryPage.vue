<template>
  <q-page class="q-pa-md">
    <!-- Top bar (simple) -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-xl">
        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">病患姓名</div>
          <q-input v-model="filters.name" dense outlined class="w-160" />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">身份證號</div>
          <q-input v-model="filters.personId" dense outlined class="w-220" />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">性別</div>
          <q-select
            v-model="filters.gender"
            :options="genderOptions"
            dense
            outlined
            emit-value
            map-options
            clearable
            class="w-120"
          />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">轉歸情形</div>
          <q-select
            v-model="filters.outcome"
            :options="outcomeOptions"
            dense
            outlined
            emit-value
            map-options
            clearable
            class="w-180"
          />
        </div>
        <q-space />

        <div class="col-auto">
          <q-btn
            color="primary"
            outline
            icon="history"
            label="歷史病患"
            class="q-mr-sm"
            @click="onHistory"
          />
          <q-btn
            color="primary"
            outline
            icon="description"
            label="當前病患"
            class="q-mr-sm"
            @click="onCurrent"
          />
          <q-btn color="primary" outline icon="restart_alt" label="重置" @click="onReset" />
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
      :rows-per-page-options="[5, 10, 20, 50]"
      class="simple-table"
    >
      <template #body-cell-material="{ col, row }">
        <q-td key="material" :props="{ col, row }" class="text-center">
          <q-icon name="inventory_2" size="18px" />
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
import { onMounted, ref, watch } from 'vue'
import { getPatInfo } from 'src/boot/api'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const filters = ref({
  name: '',
  personId: '',
  gender: '',
  outcome: '',
})

const genderOptions = [
  { label: '男', value: 'M' },
  { label: '女', value: 'F' },
]

const outcomeOptions = [
  { label: '退出', value: 'transfer' },
  { label: '腎移植', value: 'death' },
  { label: '轉出', value: 'stop' },
  { label: '死亡', value: 'stop' },
  { label: '轉入', value: 'stop' },
]

const columns = [
  { name: 'seq', label: '序', field: 'seq', align: 'center' },
  { name: 'name', label: '姓名', field: 'name', align: 'left' },
  { name: 'gender', label: '性別', field: 'gender', align: 'center' },
  { name: 'birth', label: '出生日期', field: 'birth', align: 'left' },
  { name: 'personId', label: '身份證號', field: 'personId', align: 'left' },
  { name: 'bloodAbd', label: '血/腹', field: 'bloodAbd', align: 'center' },
  { name: 'firstDialysisDate', label: '首次透析日期', field: 'firstDialysisDate', align: 'left' },
  { name: 'biochem', label: '生化指標', field: 'biochem', align: 'center' },
  { name: 'outcome', label: '轉歸情形', field: 'outcome', align: 'left' },
  { name: 'outcomeDate', label: '轉歸日期', field: 'outcomeDate', align: 'left' },
  { name: 'material', label: '耗材', field: 'material', align: 'center' },
  { name: 'doctor', label: '主治醫生', field: 'doctor', align: 'left' },
  { name: 'roundDate', label: '查房日期', field: 'roundDate', align: 'left' },
]

const rows = ref([])
const GetPatInfo = async () => {
  const res = await getPatInfo()
  if (res) {
    rows.value = res
  } else {
    $q.notify({ type: 'negative', message: '取得病患資料失敗', position: 'top' })
    return
  }
}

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

watch(
  () => [filters.value.name, filters.value.personId, filters.value.gender, filters.value.outcome],
  () => {
    pagination.value.page = 1
  },
)

const onHistory = () => console.log('history')
const onCurrent = () => console.log('current')
const onReset = () => {
  filters.value.name = ''
  filters.value.personId = ''
  filters.value.gender = 'all'
  filters.value.outcome = 'all'
}

onMounted(() => {
  GetPatInfo()
})
</script>

<style scoped>
/* ✅ 完全沿用你原本的簡單樣式 */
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

.w-120 {
  width: 120px;
}
.w-160 {
  width: 160px;
}
.w-180 {
  width: 180px;
}
.w-220 {
  width: 220px;
}

.simple-table :deep(thead th) {
  background: #f3f4f6;
  color: #111827;
  font-weight: 700;
}

.row-alt {
  background: #fafafa;
}
</style>
