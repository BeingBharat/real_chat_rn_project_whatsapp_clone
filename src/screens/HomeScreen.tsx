import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import ContactItem from '../components/ContactItem';
// import { Contacts } from '../services/Contacts'
import { SafeAreaView } from 'react-native-safe-area-context';
import Contacts from 'react-native-contacts';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import LoginComponent from '../components/LoginComponent';

export default function HomeScreen() {
  const [contact, setContact] = useState<any>([]);

  const [user, setUser] = useState<any>();

  // Handle user state changes
  function handleAuthStateChanged(user:any) {
    console.log(user,"usersss")
    setUser(user);
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);



  useEffect(() => {
    Contacts.getAll()
      .then(contacts => {
       
      const tempContact =   contacts?.map(c => {
          return {
            id: c.recordID,
            email: c.emailAddresses?.[0]?.email || '',
            phone: c.phoneNumbers?.[0]?.number || '',
            avatar: c.hasThumbnail ? c.thumbnailPath : '',
            name: c.givenName + ' ' + c.familyName,
            status: "offline"
          };
        });
        
        tempContact.push({
          id:"HGOUWehkyMWM17E2wm4F9n6lcXw2",
          name:"bharat singh",
          email:"bharatsinghatm@gmail.com",
          status:"online",
          avatar:"",
          phone:""
        })
        
        tempContact.push({
          id:"J5kyzCGkBtXtYTxfqfQQePvFY7H3",
          name:"First Email",
          email:"firstmail@gmail.com",
          status:"online",
          avatar:"",
          phone:""

        })

        tempContact.push({
          id:"yChKhzf2Q1OBhpiMyqHuRpQCfr32",
          name:"New Email",
          email:"newemail@gmail.com",
          status:"online",
          avatar:"",
          phone:""

        })

        console.log(tempContact,"tempContact");
        setContact(tempContact?.filter((val)=>val.id !==user?.uid))
      })
      .catch(e => {
        console.log(e);
      });
  }, []);

 if (!user) {
    return (
     <LoginComponent />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={contact}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ContactItem item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 16,
  },
});
