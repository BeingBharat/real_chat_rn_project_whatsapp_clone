import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatScreen from "../screens/ChatScreen";
import { BottomTabs } from "./BottomTabs";


const Stack = createNativeStackNavigator();


export function RootNavigator() {


    return (

        <Stack.Navigator initialRouteName="Tab" screenOptions={{headerShown:false}}>
            <Stack.Screen name="Tab" component={BottomTabs} />
            <Stack.Screen name="Chat" component={ChatScreen}  />
        </Stack.Navigator>
    )

}