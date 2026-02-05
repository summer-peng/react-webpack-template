import axios from "axios"

const setupAPI = (props = {}) => {
  const { requestHeader = {}, requestErrorHandler = () => {}, responseErrorHandler } = props

  const axiosInstance = axios.create({
    withCredentials: true,
  })

  axiosInstance.interceptors.request.use(
    function (config) {
      config.headers = {
        ...config.headers,
        "Content-Type": "application/json",
        ...requestHeader,
      }
      return config
    },
    function (error) {
      if (requestErrorHandler) {
        requestErrorHandler(error)
      }
      return Promise.reject(error)
    },
  )

  axiosInstance.interceptors.response.use(
    function (response) {
      return response
    },
    function (error) {
      if (responseErrorHandler) {
        responseErrorHandler(error)
      }
      return Promise.reject(error)
    },
  )

  return axiosInstance
}

export const API = setupAPI()

export default setupAPI
