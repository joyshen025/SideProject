<template>
  <q-page class="q-pa-md">
    <!-- Top bar (simple) -->
    <div class="toolbar q-pa-sm q-mb-md">
      <div class="row items-center q-col-gutter-sm">
        <div class="label q-mr-xs">病患查找</div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">姓名</div>
          <q-input v-model="filters.name" dense outlined class="w-200" @keydown.enter="onSearch" />
        </div>

        <div class="col-auto row items-center no-wrap">
          <div class="label q-mr-xs">身份證號</div>
          <q-input
            v-model="filters.personId"
            dense
            outlined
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
            label="查找"
            class="q-mr-sm"
            @click="onSearch"
          />
          <q-btn color="primary" outline icon="restart_alt" label="清空" @click="onClear" />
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
      :rows-per-page-options="[10, 20, 50]"
      class="simple-table"
    >
      <!-- 序：置中粗體 -->
      <template #body-cell-seq="{ col, row }">
        <q-td key="seq" :props="{ col, row }" class="text-center text-weight-bold">
          {{ row.seq }}
        </q-td>
      </template>

      <!-- 查看 -->
      <template #body-cell-search="{ col, row }">
        <q-td key="search" :props="{ col, row }" class="text-center">
          <q-icon
            name="search"
            size="20px"
            class="cursor-pointer text-primary"
            @click="onSearch(row)"
          />
        </q-td>
      </template>

      <!-- 姓名：粗體 -->
      <template #body-cell-name="{ col, row }">
        <q-td key="name" :props="{ col, row }" class="text-weight-bold">
          {{ row.name }}
        </q-td>
      </template>

      <!-- 出生日期：粗體 -->
      <template #body-cell-birth="{ col, row }">
        <q-td key="birth" :props="{ col, row }" class="text-weight-bold">
          {{ row.birth }}
        </q-td>
      </template>

      <!-- 身份證號：粗體 -->
      <template #body-cell-personId="{ col, row }">
        <q-td key="personId" :props="{ col, row }" class="text-weight-bold">
          {{ row.personId }}
        </q-td>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-pa-md text-grey-7">查無資料</div>
      </template>

      <!-- ✅ 自訂分頁：上一頁 / 下一頁（沿用你的模板） -->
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
            style="width: 140px"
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
// import TreatDetails from './Treat/TreatDetails.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const filters = ref({
  name: '',
  personId: '',
})

const columns = [
  { name: 'seq', label: '序', field: 'seq', align: 'center' },
  { name: 'search', label: '查看', field: 'search', align: 'center' },
  { name: 'name', label: '姓名', field: 'name', align: 'left' },
  { name: 'gender', label: '性別', field: 'gender', align: 'center' },
  { name: 'birth', label: '出生日期', field: 'birth', align: 'left' },
  { name: 'personId', label: '身份證號', field: 'personId', align: 'left' },
  { name: 'doctor', label: '主治醫生', field: 'doctor', align: 'center' },
]

const pagination = ref({
  page: 1,
  rowsPerPage: 10,
})

const perPageOptions = [
  { label: '每頁 10 筆', value: 10 },
  { label: '每頁 20 筆', value: 20 },
  { label: '每頁 50 筆', value: 50 },
]

const rows = ref([
  {
    id: 1,
    seq: 1,
    name: '劉文順',
    gender: '男',
    birth: '1950-08-20',
    personId: 'H101078377',
    doctor: '林輔傑',
  },
  {
    id: 2,
    seq: 2,
    name: '許得訓',
    gender: '男',
    birth: '1972-11-23',
    personId: 'P120937065',
    doctor: '林輔傑',
  },
  {
    id: 3,
    seq: 3,
    name: '王明宗',
    gender: '男',
    birth: '1959-03-16',
    personId: 'F120371051',
    doctor: '林輔傑',
  },
  {
    id: 4,
    seq: 4,
    name: '陳鎮川',
    gender: '男',
    birth: '1952-07-26',
    personId: 'N103217643',
    doctor: '林輔傑',
  },
  {
    id: 5,
    seq: 5,
    name: '粘文雅',
    gender: '男',
    birth: '1957-06-02',
    personId: 'N121457109',
    doctor: '林輔傑',
  },
  {
    id: 6,
    seq: 6,
    name: '楊貴琇',
    gender: '女',
    birth: '1956-06-18',
    personId: 'H201124723',
    doctor: '林輔傑',
  },
  {
    id: 7,
    seq: 7,
    name: '楊蔡桂花',
    gender: '女',
    birth: '1949-04-12',
    personId: 'P201028481',
    doctor: '林輔傑',
  },
  {
    id: 8,
    seq: 8,
    name: '李朝榮',
    gender: '男',
    birth: '1948-01-07',
    personId: 'M100328282',
    doctor: '林輔傑',
  },
  {
    id: 9,
    seq: 9,
    name: '謝萬義',
    gender: '男',
    birth: '1964-08-20',
    personId: 'Q121802348',
    doctor: '林輔傑',
  },
  {
    id: 10,
    seq: 10,
    name: '楊潤承',
    gender: '男',
    birth: '1977-08-24',
    personId: 'D121420015',
    doctor: '林輔傑',
  },
])

const filteredRows = computed(() => {
  const name = (filters.value.name || '').trim()
  const pid = (filters.value.personId || '').trim()

  return rows.value.filter((r) => {
    const okName = !name ? true : (r.name || '').includes(name)
    const okPid = !pid ? true : (r.personId || '').includes(pid)
    return okName && okPid
  })
})

const onSearch = (row) => {
  router.push({ name: 'schedule-TreatDetails' })
  console.log(row)
}

watch(
  () => [filters.value.name, filters.value.personId],
  () => {
    pagination.value.page = 1
  },
)

const onClear = () => {
  filters.value.name = ''
  filters.value.personId = ''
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

.w-200 {
  width: 200px;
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
