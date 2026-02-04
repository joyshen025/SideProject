<template>
  <q-page class="q-pa-md bg-grey-1">
    <!-- ===== Tabs ===== -->
    <div class="row q-mb-md">
      <q-btn unelevated color="green-6" label="基本資料建檔" class="q-mr-sm" />
      <q-btn unelevated color="green-8" label="臨時排班" />
    </div>

    <!-- ===== Form ===== -->
    <q-card flat bordered class="q-pa-md">
      <div class="form-grid">
        <!-- ================= 左欄 ================= -->
        <div>
          <div class="form-item">
            <div class="form-label">姓名：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">保險類別：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">記錄日期：</div>
            <div class="form-control">
              <q-input dense outlined type="date" class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">病患來源：</div>
            <div class="form-control">
              <q-option-group
                type="radio"
                inline
                :options="[
                  { label: '住院', value: 'ipd' },
                  { label: '門急診', value: 'opd' },
                ]"
              />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">性別：</div>
            <div class="form-control">
              <q-option-group
                type="radio"
                inline
                :options="[
                  { label: '男', value: 'M' },
                  { label: '女', value: 'F' },
                ]"
              />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">身份證號碼：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">出生年月：</div>
            <div class="form-control">
              <q-input dense outlined type="date" class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">年齡：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">首次治療日期：</div>
            <div class="form-control">
              <q-input dense outlined type="date" class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">本院開始治療日期：</div>
            <div class="form-control">
              <q-input dense outlined type="date" class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">家屬姓名：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">家屬關係：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">家屬電話：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>
        </div>

        <!-- ================= 中欄 ================= -->
        <div>
          <div class="form-item">
            <div class="form-label">身高：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">IC卡號：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">婚姻：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">教育程度：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">聯絡電話：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">手機：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">重大傷病卡號：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">職業：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">工作單位：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">是否為原住民：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">是否具福保身分：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">原發病大類：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">原發病細類：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>
        </div>

        <!-- ================= 右欄 ================= -->
        <div>
          <div class="form-item">
            <div class="form-label">血型：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">感染疾病：</div>
            <div class="form-control row q-gutter-sm">
              <q-checkbox label="HIV" />
              <q-checkbox label="HBV" />
              <q-checkbox label="其他傳染病" />
              <q-checkbox label="RPR" />
              <q-checkbox label="HCV" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">血管通路類型：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">透析器型號：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">管路型號：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">主治醫生：</div>
            <div class="form-control">
              <q-select dense outlined class="w-full" />
              <span class="required">*</span>
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">住院號：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>

          <div class="form-item">
            <div class="form-label">透析號：</div>
            <div class="form-control">
              <q-input dense outlined class="w-full" />
            </div>
          </div>
        </div>
      </div>
    </q-card>

    <!-- ===== Buttons ===== -->
    <div class="row justify-center q-mt-lg q-gutter-md">
      <q-btn unelevated color="orange-6" icon="add" label="新增病患" />
      <q-btn unelevated color="green-6" icon="save" label="儲存" />
    </div>
  </q-page>
</template>

<script setup></script>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.form-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.form-label {
  width: 140px;
  min-width: 140px;
  text-align: right;
  font-size: 14px;
  color: #374151;
  padding-right: 8px;
  white-space: nowrap;
}

.form-control {
  flex: 1;
  display: flex;
  align-items: center;
}

.required {
  color: #ef4444;
  margin-left: 6px;
}
</style>
