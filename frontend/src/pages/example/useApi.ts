import { useRequest } from 'ahooks'
import Taro from '@tarojs/taro'

const getVoiceRecordListApi = async (params) => {
  const res = await Taro.request({
    url: '/api/basic-arch/tianji-gateway/voice/dayRecord/list',
    method: 'GET',
    data: params,
  })

  return res.data
}

const useApi = () => {
  const {
    data: voiceRecordListData,
    runAsync: getVoiceRecordList,
    mutate: voiceRecordListDataMutate,
    loading: getVoiceRecordListLoading,
  } = useRequest(getVoiceRecordListApi, {
    manual: true,
    onSuccess: (res: any) => {
      if (!res?.success) {
        Taro.showToast({
          title: res?.message || '请求错误',
          icon: 'none',
        })
      }
    },
    onError(error) {
      Taro.showToast({
        title: error?.message || error?.data?.message || '获取数据失败, 请重试！',
        icon: 'none',
      })
    },
  })

  return {
    voiceRecordListData,
    getVoiceRecordList,
    voiceRecordListDataMutate,
    getVoiceRecordListLoading,
  }
}

export default useApi
