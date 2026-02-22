import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { RootNavigator } from './src/navigations/RootNavigator'

export default function App() {
  return (
   <NavigationContainer>
    <RootNavigator />
   </NavigationContainer>
  )
}

const styles = StyleSheet.create({})