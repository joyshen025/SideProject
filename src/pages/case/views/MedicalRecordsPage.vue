<template>
  <q-page class="q-pa-md bg-grey-2">
    <q-card flat bordered class="page-card">
      <q-card-section class="q-pa-md">
        <div class="form-grid">
          <!-- ================= 左欄 ================= -->
          <div class="col">
            <div class="form-row">
              <div class="form-label">姓名:</div>
              <div class="form-field">
                <q-input v-model="form.Name" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">身份證號:</div>
              <div class="form-field">
                <q-input v-model="form.PersonId" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">病歷號:</div>
              <div class="form-field">
                <q-input v-model="form.ChartNo" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">轉入院所名稱:</div>
              <div class="form-field">
                <q-input v-model="form.TransferHospitalName" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">轉入院所醫事代號:</div>
              <div class="form-field">
                <q-input v-model="form.TransferHospitalCode" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">開始血液透析日期:</div>
              <div class="form-field">
                <q-input v-model="form.HDStartDate" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">是否本院開始血液透析:</div>
              <div class="form-field inline">
                <q-radio v-model="form.IsHDStartHere" :val="true" label="是" dense />
                <q-radio v-model="form.IsHDStartHere" :val="false" label="否" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">開始血液透析院所:</div>
              <div class="form-field">
                <q-input v-model="form.HDStartHospital" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腹膜透析開始日期:</div>
              <div class="form-field">
                <q-input v-model="form.PDStartDate" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">是否本院開始腹膜透析:</div>
              <div class="form-field inline">
                <q-radio v-model="form.IsPDStartHere" :val="true" label="是" dense />
                <q-radio v-model="form.IsPDStartHere" :val="false" label="否" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腹膜透析開始院所:</div>
              <div class="form-field">
                <q-input v-model="form.PDStartHospital" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腎移植日期:</div>
              <div class="form-field">
                <q-input v-model="form.KTDate" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">是否本院腎移植:</div>
              <div class="form-field inline">
                <q-radio v-model="form.IsKTHere" :val="true" label="是" dense />
                <q-radio v-model="form.IsKTHere" :val="false" label="否" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腎移植院所:</div>
              <div class="form-field">
                <q-input v-model="form.KTHospital" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">是否知為慢性腎衰竭:</div>
              <div class="form-field inline">
                <q-radio v-model="form.KnowCKD" :val="true" label="是" dense />
                <q-radio v-model="form.KnowCKD" :val="false" label="否" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">BUN或Creatinine 異常:</div>
              <div class="form-field inline">
                <q-radio v-model="form.BunCrAbnormal" :val="true" label="是" dense />
                <q-radio v-model="form.BunCrAbnormal" :val="false" label="否" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">BUN/Creatinine檢驗日期:</div>
              <div class="form-field">
                <q-input v-model="form.BunCrDate" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">BUN (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.BUN1" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Creatinine (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Creatinine1" dense outlined />
              </div>
            </div>
          </div>

          <!-- ================= 中欄 ================= -->
          <div class="col">
            <div class="form-row">
              <div class="form-label">腎臟超音波檢查異常:</div>
              <div class="form-field inline">
                <q-radio v-model="form.USAbnormal" :val="true" label="是" dense />
                <q-radio v-model="form.USAbnormal" :val="false" label="否" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腎臟超音波檢查異常說明:</div>
              <div class="form-field">
                <q-input v-model="form.USAbnormalNote" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腎臟超音波檢查異常其他說明:</div>
              <div class="form-field">
                <q-input v-model="form.USOtherNote" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">腎臟超音波檢驗日期:</div>
              <div class="form-field">
                <q-input v-model="form.USDate" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">其他系統性疾病:</div>
              <div class="form-field">
                <q-select
                  v-model="form.SystemDisease"
                  :options="systemDiseaseOptions"
                  dense
                  outlined
                  emit-value
                  map-options
                  clearable
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">其他說明:</div>
              <div class="form-field">
                <q-input v-model="form.SystemDiseaseNote" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">DM型式:</div>
              <div class="form-field inline">
                <q-radio v-model="form.DMType" val="IDDM" label="IDDM" dense />
                <q-radio v-model="form.DMType" val="NDDM" label="NDDM" dense />
                <q-radio v-model="form.DMType" val="UNKNOWN" label="未明" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">檢驗日期:</div>
              <div class="form-field">
                <q-input v-model="form.LabDate2" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Hct (%):</div>
              <div class="form-field">
                <q-input v-model="form.Hct2" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Hb (g/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Hb2" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">BUN (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.BUN2" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Creatinine (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Creatinine2" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">K (meq/l):</div>
              <div class="form-field">
                <q-input v-model="form.K2" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Hb (ml/min):</div>
              <div class="form-field">
                <q-input v-model="form.HbMlMin" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Albumin (gm/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Albumin2" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">體重 (kg):</div>
              <div class="form-field">
                <q-input v-model="form.Weight" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">身高 (cm):</div>
              <div class="form-field">
                <q-input v-model="form.Height" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">eGFR (ml/min):</div>
              <div class="form-field">
                <q-input v-model="form.eGFR" dense outlined />
              </div>
            </div>
          </div>

          <!-- ================= 右欄 ================= -->
          <div class="col">
            <div class="form-row">
              <div class="form-label">HBsAg:</div>
              <div class="form-field inline">
                <q-radio v-model="form.HBsAg" val="POS" label="陽性" dense />
                <q-radio v-model="form.HBsAg" val="NEG" label="陰性" dense />
                <q-radio v-model="form.HBsAg" val="NA" label="未做" dense />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Anti_HCV:</div>
              <div class="form-field inline">
                <q-radio v-model="form.AntiHCV" val="POS" label="陽性" dense />
                <q-radio v-model="form.AntiHCV" val="NEG" label="陰性" dense />
                <q-radio v-model="form.AntiHCV" val="NA" label="未做" dense />
              </div>
            </div>

            <div class="form-row top-align">
              <div class="form-label">適應症種類:</div>
              <div class="form-field">
                <div class="stack">
                  <q-radio
                    v-model="form.Indication"
                    val="A"
                    dense
                    label="血清肌酸酐>=8mg/dl或肌酸酐廓清率<=5ml/min，並合併下列症狀者"
                  />
                  <q-radio
                    v-model="form.Indication"
                    val="B"
                    dense
                    label="重度慢性腎衰竭肌清廓<15ml/min並合併下列症狀者"
                  />
                  <q-radio v-model="form.Indication" val="C" dense label="其他，並合併下列症狀者" />
                </div>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">其他症狀:</div>
              <div class="form-field">
                <q-select
                  v-model="form.OtherSymptom"
                  :options="otherSymptomOptions"
                  dense
                  outlined
                  emit-value
                  map-options
                  clearable
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">其他症狀(說明):</div>
              <div class="form-field">
                <q-input v-model="form.OtherSymptomNote" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">緊急透析原因:</div>
              <div class="form-field">
                <q-select
                  v-model="form.EmergencyReason"
                  :options="emergencyReasonOptions"
                  dense
                  outlined
                  emit-value
                  map-options
                  clearable
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">緊急透析原因(其他):</div>
              <div class="form-field">
                <q-input v-model="form.EmergencyReasonOther" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">檢驗日期:</div>
              <div class="form-field">
                <q-input v-model="form.LabDate3" dense outlined>
                  <template #append>
                    <q-icon name="event" class="cursor-pointer" />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Hct (%):</div>
              <div class="form-field">
                <q-input v-model="form.Hct3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Hb (g/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Hb3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">BUN (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.BUN3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Creatinine (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Creatinine3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">CCr (ml/min):</div>
              <div class="form-field">
                <q-input v-model="form.CCr" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Na (mg/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Na" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">K (meq/l):</div>
              <div class="form-field">
                <q-input v-model="form.K3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">HCO3 (meq/l):</div>
              <div class="form-field">
                <q-input v-model="form.HCO3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">Albumin (gm/dl):</div>
              <div class="form-field">
                <q-input v-model="form.Albumin3" dense outlined />
              </div>
            </div>

            <div class="form-row">
              <div class="form-label">是否初次申請重大傷病:</div>
              <div class="form-field inline">
                <q-radio v-model="form.FirstCatastrophic" :val="true" label="是" dense />
                <q-radio v-model="form.FirstCatastrophic" :val="false" label="否" dense />
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <!-- 底部按鈕列 -->
      <div class="bottom-bar">
        <q-btn
          unelevated
          color="green-7"
          icon="save"
          label="儲存"
          class="q-mr-sm"
          @click="onSave"
        />
        <q-btn unelevated color="primary" label="Show values" @click="onShowValues" />
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  Name: '',
  PersonId: '',
  ChartNo: '',

  TransferHospitalName: '',
  TransferHospitalCode: '',

  HDStartDate: '',
  IsHDStartHere: false,
  HDStartHospital: '',

  PDStartDate: '',
  IsPDStartHere: false,
  PDStartHospital: '',

  KTDate: '',
  IsKTHere: false,
  KTHospital: '',

  KnowCKD: false,
  BunCrAbnormal: false,
  BunCrDate: '',
  BUN1: '',
  Creatinine1: '',

  USAbnormal: false,
  USAbnormalNote: '',
  USOtherNote: '',
  USDate: '',
  SystemDisease: '',
  SystemDiseaseNote: '',

  DMType: 'UNKNOWN',

  LabDate2: '',
  Hct2: '',
  Hb2: '',
  BUN2: '',
  Creatinine2: '',
  K2: '',
  HbMlMin: '',
  Albumin2: '',
  Weight: '',
  Height: '',
  eGFR: '',

  HBsAg: 'NA',
  AntiHCV: 'NA',
  Indication: '',
  OtherSymptom: '',
  OtherSymptomNote: '',
  EmergencyReason: '',
  EmergencyReasonOther: '',

  LabDate3: '',
  Hct3: '',
  Hb3: '',
  BUN3: '',
  Creatinine3: '',
  CCr: '',
  Na: '',
  K3: '',
  HCO3: '',
  Albumin3: '',

  FirstCatastrophic: false,
})

const systemDiseaseOptions = [
  { label: '無', value: '' },
  { label: '高血壓', value: 'HTN' },
  { label: '心臟病', value: 'CARD' },
  { label: '肝病', value: 'LIVER' },
  { label: '其他', value: 'OTHER' },
]

const otherSymptomOptions = [
  { label: '無', value: '' },
  { label: '尿毒症症狀', value: 'UREMIA' },
  { label: '肺水腫', value: 'PULM_EDEMA' },
  { label: '高血鉀', value: 'HYPER_K' },
  { label: '代謝性酸中毒', value: 'ACIDOSIS' },
  { label: '其他', value: 'OTHER' },
]

const emergencyReasonOptions = [
  { label: '無', value: '' },
  { label: '肺水腫', value: 'PULM_EDEMA' },
  { label: '高血鉀', value: 'HYPER_K' },
  { label: '酸中毒', value: 'ACIDOSIS' },
  { label: '其他', value: 'OTHER' },
]

const onSave = () => {
  console.log('save:', form.value)
}

const onShowValues = () => {
  console.log('values:', JSON.stringify(form.value, null, 2))
}
</script>

<style scoped>
.page-card {
  background: #fff;
}

/* 三欄 */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 26px;
}

/* 每列同一行 */
.form-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

/* 有些列文字比較長，讓它靠上 */
.top-align {
  align-items: flex-start;
}

.form-label {
  width: 220px; /* 你要更像圖可調大/調小 */
  text-align: right;
  color: #374151;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

.form-field {
  flex: 1;
  min-width: 260px;
}

.form-field.inline {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 40px;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bottom-bar {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 14px 12px;
  border-top: 1px solid #e5e7eb;
  background: #f3f4f6;
}
</style>
