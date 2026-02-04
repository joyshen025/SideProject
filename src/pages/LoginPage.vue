<template>
  <div class="login-page flex flex-center">
    <q-card class="login-card" flat bordered>
      <!-- Header -->
      <div class="card-header row items-center no-wrap">
        <q-icon name="lock" size="18px" class="q-mr-sm" />
        <div class="text-subtitle1 text-weight-medium">登入</div>
      </div>

      <!-- Body -->
      <q-card-section class="q-pa-md">
        <div class="form-grid">
          <div class="label">使用人：</div>
          <q-input
            v-model="form.username"
            dense
            outlined
            placeholder="請輸入帳號"
            class="field"
            autocomplete="username"
            @keydown.enter="onLogin"
          />

          <div class="label">密碼：</div>
          <q-input
            v-model="form.password"
            dense
            outlined
            :type="showPwd ? 'text' : 'password'"
            placeholder="請輸入密碼"
            class="field"
            autocomplete="current-password"
            @keydown.enter="onLogin"
          >
            <template #append>
              <q-btn
                flat
                round
                dense
                :icon="showPwd ? 'visibility_off' : 'visibility'"
                @click="showPwd = !showPwd"
              />
            </template>
          </q-input>
        </div>
      </q-card-section>

      <!-- Footer -->
      <q-card-actions align="right" class="q-pa-sm footer">
        <q-btn
          unelevated
          color="primary"
          icon="check_circle"
          label="登入"
          :loading="loading"
          @click="onLogin"
        />
      </q-card-actions>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import { postLogin } from 'src/boot/api'

const $q = useQuasar()
const router = useRouter()

const form = ref({
  username: '',
  password: '',
})

const showPwd = ref(false)
const loading = ref(false)

const onLogin = async () => {
  if (!form.value.username || !form.value.password) {
    $q.notify({
      type: 'warning',
      message: '請輸入帳號與密碼',
      position: 'top',
    })
    return
  }

  loading.value = true
  try {
    await postLogin({
      Name: form.value.username,
      Permit: form.value.password,
    })

    router.replace('/schedule/schedulePage')
  } catch {
    $q.notify({
      type: 'negative',
      message: '登入失敗，請確認帳密',
      position: 'top',
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: #1f6fb7;
}

.login-card {
  width: 420px;
  border-radius: 4px;
  overflow: hidden;
  background: #ffffff;
}

.card-header {
  padding: 8px 12px;
  background: #6da9dd;
  color: #ffffff;
}

.form-grid {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 12px 10px;
  align-items: center;
}

.label {
  color: #666;
  text-align: right;
  white-space: nowrap;
}

.field :deep(.q-field__control) {
  height: 34px;
}

.footer {
  background: #f3f3f3;
  border-top: 1px solid #e6e6e6;
}
</style>
