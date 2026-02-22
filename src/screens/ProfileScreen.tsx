import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import LoginComponent from '../components/LoginComponent';
import { getAuth, onAuthStateChanged, signOut } from '@react-native-firebase/auth';

export default function ProfileScreen() {
  const [profileData, setProfileData] = useState<any>({});




  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();

  // Handle user state changes
  function handleAuthStateChanged(user:any) {
    console.log(user,"usersss")
    setUser(user);
     setProfileData({
      name: user?.email,
      email:user?.email,
      phone: '9876543210',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      uid: user?.uid,
    });
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  useEffect(() => {
    setProfileData({
      name: 'John Doe',
      email: 'bharat.tech@gmail.com',
      phone: '9876543210',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      uid: 'user_12345',
    });
  }, []);

  const handleLogout = () => {
     signOut(getAuth()).then(() => console.log('User signed out!'));
  };

  return user ? 

  
  (
 <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>
          {profileData?.name?.[0]?.toUpperCase() || ''}
        </Text>
      </View>

      <Text style={styles.nameText}>
        {profileData?.name || ''}
      </Text>

      <Text style={styles.emailText}>
        {profileData?.email || ''}
      </Text>

      <Text style={styles.phoneText}>
        {profileData?.uid || ''}
      </Text>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )

  :


   <LoginComponent />
}
   
   



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    paddingTop: 80,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#25D366',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 40,
    fontWeight: '600',
  },
  nameText: {
    color: '#161414',
    fontSize: 16,
    marginBottom: 5,
  },
  emailText: {
    color: '#938888',
    fontSize: 12,
    marginBottom: 5,
  },
  phoneText: {
    color: '#938888',
    fontSize: 12,
  },
  logoutButton: {
    backgroundColor: '#25D366',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 30,
  },
  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
