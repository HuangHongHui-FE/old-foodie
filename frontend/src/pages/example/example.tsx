import { View, Text, Input } from '@tarojs/components'
import { useState } from 'react'
import { useShopList, useShopDetail, useSearchShops } from '@/utils/useApi'
import './example.less'

export default function ExamplePage() {
  const [shopId, setShopId] = useState('1')
  const [searchKeyword, setSearchKeyword] = useState('')

  // 使用商店列表API
  const { 
    data: shopList, 
    loading: shopListLoading, 
    error: shopListError, 
    run: fetchShopList 
  } = useShopList()

  // 使用商店详情API
  const { 
    data: shopDetail, 
    loading: shopDetailLoading, 
    error: shopDetailError, 
    run: fetchShopDetail 
  } = useShopDetail()

  // 使用搜索API
  const { 
    data: searchResult, 
    loading: searchLoading, 
    error: searchError, 
    run: searchShops 
  } = useSearchShops()

  return (
    <View className="container">
      <Text className="title">API请求示例</Text>

      {/* 商店列表示例 */}
      <View className="section">
        <Text className="section-title">1. 获取商店列表</Text>
        <View className="button" onClick={() => fetchShopList({ page: 1, pageSize: 10 })}>
          获取商店列表
        </View>
        
        {shopListLoading && <View className="loading">加载中...</View>}
        {shopListError && <View className="error">请求失败，请稍后重试</View>}
        {shopList && (
          <View className="result">
            <Text>商店列表：{JSON.stringify(shopList, null, 2)}</Text>
          </View>
        )}
      </View>

      {/* 商店详情示例 */}
      <View className="section">
        <Text className="section-title">2. 获取商店详情</Text>
        <Input
          className="search-input"
          value={shopId}
          onChange={(e) => setShopId(e.detail.value)}
          placeholder="请输入商店ID"
        />
        <View className="button" onClick={() => fetchShopDetail(shopId)}>
          获取商店详情
        </View>
        
        {shopDetailLoading && <View className="loading">加载中...</View>}
        {shopDetailError && <View className="error">请求失败，请稍后重试</View>}
        {shopDetail && (
          <View className="result">
            <Text>商店详情：{JSON.stringify(shopDetail, null, 2)}</Text>
          </View>
        )}
      </View>

      {/* 搜索示例 */}
      <View className="section">
        <Text className="section-title">3. 搜索商店</Text>
        <Input
          className="search-input"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.detail.value)}
          placeholder="请输入搜索关键词"
        />
        <View className="button" onClick={() => searchShops(searchKeyword)}>
          搜索商店
        </View>
        
        {searchLoading && <View className="loading">搜索中...</View>}
        {searchError && <View className="error">搜索失败，请稍后重试</View>}
        {searchResult && (
          <View className="result">
            <Text>搜索结果：{JSON.stringify(searchResult, null, 2)}</Text>
          </View>
        )}
      </View>
    </View>
  )
}
