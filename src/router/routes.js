const routes = [
  {
    path: '/',
    redirect: '/login',
  },

  {
    path: '/login',
    component: () => import('pages/LoginPage.vue'),
  },

  {
    path: '/MainLayout',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      // 工作流程
      {
        path: '/schedule/schedulePage',
        name: 'schedule-schedulePage',
        component: () => import('pages/schedule/schedulePage.vue'),
      },
      {
        path: '/schedule/CheckInPage',
        name: 'schedule-CheckInPage',
        component: () => import('pages/schedule/views/checkInPage.vue'),
      },
      {
        path: '/schedule/AcutePage',
        name: 'schedule-AcutePage',
        component: () => import('pages/schedule/views/AcutePage.vue'),
      },
      {
        path: '/schedule/TreatPage',
        name: 'schedule-TreatPage',
        component: () => import('pages/schedule/views/TreatPage.vue'),
        children: [],
      },
      {
        path: '/schedule/TreatPage/TreatDetails',
        name: 'schedule-TreatDetails',
        component: () => import('pages/schedule/views/Treat/TreatDetails.vue'),
      },

      // 病例
      {
        path: '/case/MedicalHistoryPage',
        name: 'case-MedicalHistoryPage',
        component: () => import('src/pages/case/views/MedicalHistoryPage.vue'),
      },
      { path: '/case/info', name: 'case-info', component: () => import('pages/case/casePage.vue') },
      {
        path: '/case/biochem',
        name: 'case-biochem',
        component: () => import('pages/case/casePage.vue'),
      },
      {
        path: '/case/MedicalRecordsPage',
        name: 'case-MedicalRecordsPage',
        component: () => import('src/pages/case/views/MedicalRecordsPage.vue'),
      },

      // 系統管理
      {
        path: '/sys/template',
        name: 'sys-template',
        component: () => import('pages/sys/systemPage.vue'),
      },
      {
        path: '/sys/inStock',
        name: 'sys-inStock',
        component: () => import('pages/sys/systemPage.vue'),
      },
      {
        path: '/sys/system',
        name: 'sys-system',
        component: () => import('pages/sys/systemPage.vue'),
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
