import axios from 'axios'
import { BASE_URL, REQUEST_TIMEOUT } from '@/core/config/api.config'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: REQUEST_TIMEOUT,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response) {
      return Promise.reject(
        new Error(`Error ${error.response.status}: ${error.response.statusText}`)
      )
    }
    return Promise.reject(new Error('Something went wrong'))
  }
)
