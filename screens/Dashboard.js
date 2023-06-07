import { View, Text, Button } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

export default function Dashboard() {
    const nav = useNavigation();
  return (
    <View>
      <Button title='go' onPress={()=>nav.navigate('Home')}/>
    </View>
  )
}