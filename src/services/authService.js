import apiClient from './apiClient'

const authService = {
  async login(credentials) {
    const { data } = await apiClient.post('/api/User/Login', credentials, {
      skipAuth: true,
    })
    return data
  },

  async register(user) {
    const { data } = await apiClient.post('/api/User', user, {
      skipAuth: true,
    })
    return data
  },
}

export default authService
