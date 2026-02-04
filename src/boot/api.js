import axios from 'axios'

const BASE_URL = '/Hemodialysis'
const TOKEN_KEY = 'token'

// axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error),
)

// 登入
export const postLogin = async (body) => {
  const res = await api.post('/Auth/Login', body)

  if (res?.Teken) {
    sessionStorage.setItem(TOKEN_KEY, res.Teken)
  }

  return res
}

//登出
export const postLogout = () => api.post(`/Auth/Logout`)


// 樓層清單
export const getFloor = () => api.get(`/Common/Floor`)

// 床區清單
export const getBedArea = (floor) => api.get(`/Common/BedArea?floor=${floor}`)

// 本周排班列表
export const getThisWeek = (query) => api.get(`/AppointmentSetup/GetThisWeek${query}`)

// 排班
export const getAppointment = (query) => api.get(`/api/Appointment${query}`)

// 固定排班(共2周)
export const getAppointmentStatic = () => api.get(`/AppointmentStatic/GetList`)

// 病患資料
export const getPatInfo = (query) => api.get(`/api/PatInfo${query}`)

export default api
