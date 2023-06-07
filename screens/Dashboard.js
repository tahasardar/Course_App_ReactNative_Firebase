import { View, Text, Button } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import {firebase} from '../Firebase';
export default function Dashboard() {
    const nav = useNavigation();
  return (
    <View>
      <Button title='go' onPress={()=>firebase.auth().signOut()}/>
    </View>
  )
}