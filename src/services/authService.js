import axios from 'axios'

const  API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://restaurant.aqoyss.com/api',
  headers: { 'Content-Type': 'application/json' }
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const login = async (email, password) => {
  const response = await API.post('/login', { email, password })
  console.log('API Response:', JSON.stringify(response.data))
  return response.data
}

// طباعة للتأكد من baseURL الخاص بخدمة المصادقة عند التطوير
try {
  console.log('AuthService baseURL:', API.defaults.baseURL)
} catch (e) {}

export default API