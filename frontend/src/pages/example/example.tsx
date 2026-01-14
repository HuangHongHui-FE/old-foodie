import { View, Text, Input } from "@tarojs/components";
import { useState } from "react";
import "./example.less";

export default function ExamplePage() {
  const [shopId, setShopId] = useState("1");
  const [searchKeyword, setSearchKeyword] = useState("");

  return (
    <View className="container">
      <Text className="title">API请求示例</Text>
    </View>
  );
}
