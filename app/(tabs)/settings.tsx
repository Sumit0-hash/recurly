import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView as RNSafeAreaView, SafeAreaView } from "react-native-safe-area-context";


const Settings = () => {
  return (
    <SafeAreaView className='flex-1 bg-background p-5'>
      <Text>Settings</Text>
    </SafeAreaView>
  )
}

export default Settings