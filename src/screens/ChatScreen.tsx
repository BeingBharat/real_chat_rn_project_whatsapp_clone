import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import firestore from '@react-native-firebase/firestore';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import statusBarHeightFn from '../services/utils';


export default function ChatScreen({ route }: { route: any }) {
  const [input, setInput] = useState('');

  const navigation = useNavigation();
  const receiverId = route?.params?.receiverId || '2';

  const [user, setUser] = useState<any>();

  // Handle user state changes
  function handleAuthStateChanged(user: any) {
    setUser(user);
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  firestore()
    .collection('users')
    .doc('ZYyqbltASwOSZuQ0Nlan')
    .get()
    .then(data => {
      console.log(data, 'userCollection');
    });

  const [messages, setMessages] = useState<any>([]);

  const generateChatId = (uid1: string, uid2: string) => {
    return uid1 > uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
  };

  useEffect(() => {
    const chatId = generateChatId(user?.uid, receiverId);
    console.log(chatId, 'chatId');

    if (user?.uid) {
      const subscriber = firestore()
        .collection('chats')
        .doc(chatId)
        .collection('messages')
        .orderBy('createdAt', 'desc')
        .onSnapshot(documentSnapshot => {
          const tempArr: any[] = [];
          documentSnapshot.forEach(doc => {
            tempArr.push({
              id: doc.id,
              ...doc.data(),
            });
          });
          setMessages(tempArr);
        });

      // Stop listening for updates when no longer required
      return () => subscriber();
    }
  }, [user]);

  const sendMessageFireStore = () => {
    if (input.trim() === '') return;

    const chatId = generateChatId(user?.uid, receiverId);

    firestore()
      .collection('chats')
      .doc(chatId)
      .collection('messages')
      .doc()
      .set({
        text: input,
        senderId: user?.uid,
        createdAt: firestore.FieldValue.serverTimestamp(),
      })
      .then(() => {
        console.log('User added!');
        setInput('');
      });
  };

  const currentUserID = user?.uid; // Simulating current user ID

  const _renderItem = ({ item }: { item: any }) => {
    const isMe = item.senderId === currentUserID;
    return (
      <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
        <Text>{item.text}</Text>
        <Text style={styles.bubbleTime}>
          {item?.createdAt?.toDate
            ? item?.createdAt?.toDate().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
            : ''}
        </Text>
      </View>
    );
  };

  // const sendMessage = () => {
  //   if (input.trim() === '') return; // Prevent sending empty messages

  //   const newMessage = {
  //     id: (messages.length + 1).toString(),
  //     text: input,
  //     senderId: currentUserID,
  //     time: new Date().toLocaleTimeString([], {
  //       hour: '2-digit',
  //       minute: '2-digit',
  //     }),
  //   };
  //   setMessages((prev:any) => [newMessage, ...prev]);
  //   setInput('');
  // };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableOpacity
        style={[styles.backButton, { marginTop: statusBarHeightFn() }]}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={30} />
      </TouchableOpacity>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={_renderItem}
        inverted
        contentContainerStyle={styles.listContent}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Type a message"
          value={input}
          onChangeText={setInput}
          style={styles.input}
        />
        <TouchableOpacity
          onPress={sendMessageFireStore}
          style={styles.sendButton}
        >
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  backButton: {
    margin: 20,
  },
  list: {
    height: '95%',
  },
  listContent: {
    padding: 10,
  },
  bubble: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 1,
    maxWidth: '75%',
  },
  bubbleMe: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  bubbleThem: {
    backgroundColor: '#c5b7b7',
    alignSelf: 'flex-start',
  },
  bubbleTime: {
    fontSize: 10,
    color: '#555',
    marginTop: 5,
  },
  inputRow: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    margin: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    borderColor: '#ddd',
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  sendButton: {
    backgroundColor: '#25D366',
    padding: 10,
    borderRadius: 20,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
