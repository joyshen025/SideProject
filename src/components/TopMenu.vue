<template>
  <div class="menu-bar">
    <q-btn-dropdown
      class="group-btn"
      unelevated
      no-caps
      dropdown-icon="keyboard_arrow_down"
      :label="selectedGroup.label"
    >
      <q-list separator class="group-list">
        <q-item
          v-for="item in menuGroups"
          :key="item.key"
          clickable
          v-close-popup
          @click="onSelectGroup(item)"
        >
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-btn-dropdown>

    <div class="divider"></div>

    <div class="tabs">
      <q-btn
        v-for="item in selectedGroup.items"
        :key="item.key"
        class="tab-btn"
        unelevated
        no-caps
        :class="{ active: activeKey === item.key }"
        @click="onClickItem(item)"
      >
        {{ item.label }}
      </q-btn>
    </div>

    <div class="logout-wrap">
      <q-btn
        class="logout-btn px-4"
        label="登出"
        unelevated
        no-caps
        :loading="logoutLoading"
        :disable="logoutLoading"
        @click="openLogoutConfirm"
      />
    </div>

    <q-dialog v-model="logoutConfirmOpen" persistent>
      <q-card class="logout-dialog-card">
        <q-card-section class="text-h6">登出</q-card-section>

        <q-card-section class="q-pt-none">確定要登出嗎？</q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="取消" v-close-popup :disable="logoutLoading" />
          <q-btn
            unelevated
            class="logout-btn"
            label="確定登出"
            :loading="logoutLoading"
            :disable="logoutLoading"
            @click="confirmLogout"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useRoute, useRouter } from 'vue-router'
import { postLogout } from 'src/boot/api'

const $q = useQuasar()
const router = useRouter()
const route = useRoute()

const menuGroups = [
  {
    key: 'workflow',
    label: '工作流程',
    items: [
      { key: 'schedule', label: '排班', to: '/schedule/schedulePage' },
      { key: 'checkin', label: '報到', to: '/schedule/CheckInPage' },
      { key: 'acute', label: '急性', to: '/schedule/AcutePage' },
      { key: 'treat', label: '治療', to: '/schedule/TreatPage' },
    ],
  },
  {
    key: 'emr',
    label: '病歷',
    items: [
      { key: 'history', label: '病史', to: '/case/MedicalHistoryPage' },
      { key: 'msg', label: '訊息', to: '/case/info' },
      { key: 'lab', label: '生化', to: '/case/biochem' },
      { key: 'dx', label: '診斷', to: '' },
      { key: 'record', label: '病歷', to: '/case/MedicalRecordsPage' },
    ],
  },
  {
    key: 'stat',
    label: '統計',
    items: [
      { key: 'quality', label: '品質', to: '' },
      { key: 'upload', label: '上傳', to: '' },
    ],
  },
  {
    key: 'sys',
    label: '系統管理',
    items: [
      { key: 'template', label: '範本', to: '/sys/template' },
      { key: 'inventory', label: '庫存', to: '/sys/inStock' },
      { key: 'system', label: '系統', to: '/sys/system' },
    ],
  },
]

const selectedGroupKey = ref(menuGroups[0].key)
const activeKey = ref(menuGroups[0].items[0]?.key || '')

const selectedGroup = computed(() => {
  return menuGroups.find((g) => g.key === selectedGroupKey.value) || menuGroups[0]
})

const onSelectGroup = async (group) => {
  selectedGroupKey.value = group.key

  const firstItem = group?.items?.[0]
  if (!firstItem) return

  activeKey.value = firstItem.key || ''

  if (firstItem.to) {
    await router.push(firstItem.to)
  }
}

const logoutLoading = ref(false)
const logoutConfirmOpen = ref(false)

const openLogoutConfirm = () => {
  logoutConfirmOpen.value = true
}

const doLogout = async () => {
  if (logoutLoading.value) return

  try {
    logoutLoading.value = true

    await postLogout()

    $q.notify({ type: 'positive', message: '已登出' })

    await router.replace('/login')
    localStorage.removeItem('token')
  } catch (err) {
    console.error('logout failed:', err)
    $q.notify({ type: 'negative', message: '登出失敗，請稍後再試' })
  } finally {
    logoutLoading.value = false
  }
}

const confirmLogout = async () => {
  logoutConfirmOpen.value = false
  await doLogout()
}

const onClickItem = async (item) => {
  activeKey.value = item.key

  if (item.action === 'logout') {
    openLogoutConfirm()
    return
  }

  if (item.to) {
    await router.push(item.to)
  }
}

const syncActiveByRoute = () => {
  const fullPath = route.path
  for (const g of menuGroups) {
    const found = g.items.find((it) => it.to && fullPath.startsWith(it.to))
    if (found) {
      selectedGroupKey.value = g.key
      activeKey.value = found.key
      return
    }
  }
}

watch(
  () => route.path,
  () => syncActiveByRoute(),
  { immediate: true },
)
</script>

<style scoped>
.menu-bar {
  display: flex;
  align-items: center;
  height: 64px;
  padding: 0 14px;
  background: #3f4f6f;
  color: #fff;
}
.group-btn {
  height: 48px;
  padding: 0 16px;
}
.group-btn :deep(.q-btn__content) {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
}
.group-btn :deep(.q-btn-dropdown__arrow) {
  font-size: 28px;
}
.group-list {
  min-width: 240px;
}
.group-list :deep(.q-item) {
  min-height: 52px;
  padding: 12px 16px;
}
.group-list :deep(.q-item__section--main) {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
}
.divider {
  width: 1px;
  height: 34px;
  margin: 0 14px;
  background: rgba(255, 255, 255, 0.2);
}
.tabs {
  display: flex;
  gap: 10px;
  align-items: center;
  overflow-x: auto;
  flex: 1;
  padding-bottom: 2px;
}
.tab-btn {
  background: transparent;
  color: #fff;
  border-radius: 10px;
  font-size: 24px;
  font-weight: 600;
}
.tab-btn:hover {
  background: rgba(255, 255, 255, 0.08);
}
.tab-btn.active {
  background: #2f67d5;
}
.logout-wrap {
  display: flex;
  align-items: center;
}
.logout-btn {
  border-radius: 10px;
  font-size: 18px;
  background: #d63a3a;
  color: #fff;
}
.logout-btn:hover {
  background: #c53131;
}
.logout-dialog-card {
  min-width: 320px;
  border-radius: 12px;
}
</style>
