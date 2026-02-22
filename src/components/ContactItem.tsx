import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { CounterItem, RootStack } from '../services/types'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'





export default function ContactItem({item}:{item:CounterItem}) {

   const navigation = useNavigation<NativeStackNavigationProp<RootStack>>();

    const initials = item.name.split(" ").map((n)=> n[0]).join("").toUpperCase()   
    
    const onPress=()=>{

      navigation.navigate("Chat",{receiverId: item.id})
    }

  return (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      {item.avatar ? (
        <Image source={{ uri: item?.avatar }} style={styles.avatarImage} />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text numberOfLines={1} style={styles.status}>
          {item.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#25D366',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  status: {
    color: '#666',
    fontSize: 14,
    marginTop: 2,
  },
});