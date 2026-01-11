import { useRequest } from 'ahooks'
import Taro from '@tarojs/taro'

// API基础配置
const API_BASE_URL = 'https://api.example.com'

// 通用请求函数
export const request = async (options: {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: any
}) => {
  const {
    url,
    method = 'GET',
    data,
    header = {}
  } = options

  try {
    const res = await Taro.request({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header
      }
    })

    if (res.statusCode === 200) {
      return res.data
    } else {
      throw new Error(`请求失败: ${res.statusCode}`)
    }
  } catch (error) {
    console.error('API请求错误:', error)
    throw error
  }
}

// 通用API Hook
export const useApi = <T = any>(
  service: (...args: any[]) => Promise<T>,
  options?: any
) => {
  return useRequest<T>(service, {
    manual: true,
    refreshDeps: [],
    onError: (error) => {
      Taro.showToast({
        title: '请求失败，请稍后重试',
        icon: 'none'
      })
      console.error('API请求错误:', error)
    },
    ...options
  })
}

// 具体API Hooks
export const useShopList = () => {
  return useApi(async (params?: any) => {
    return request({
      url: '/shops',
      method: 'GET',
      data: params
    })
  })
}

export const useShopDetail = () => {
  return useApi(async (id: string) => {
    return request({
      url: `/shops/${id}`,
      method: 'GET'
    })
  })
}

export const useAddReview = () => {
  return useApi(async (data: any) => {
    return request({
      url: '/reviews',
      method: 'POST',
      data
    })
  })
}

export const useSearchShops = () => {
  return useApi(async (keyword: string) => {
    return request({
      url: '/search',
      method: 'GET',
      data: { keyword }
    })
  })
}
