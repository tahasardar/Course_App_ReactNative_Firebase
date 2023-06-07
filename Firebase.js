import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/database";
import { getReactNativePersistence } from "firebase/auth/react-native";
import { initializeAuth } from "firebase/auth/react-native"; 
import AsyncStorage from '@react-native-async-storage/async-storage'
const firebaseConfig = {
  apiKey: "AIzaSyAzaNOZnYHVlNxLoeQKPgJw2wIey0XfJMY",
  authDomain: "icourse-cb97d.firebaseapp.com",
  projectId: "icourse-cb97d",
  storageBucket: "icourse-cb97d.appspot.com",
  messagingSenderId: "483909622429",
  appId: "1:483909622429:web:888e427a0e460c15b8d274",
  measurementId: "G-KJVTBMTZGH",
};
if (!firebase.apps.length) {
   firebase.initializeApp(firebaseConfig);
   initializeAuth(firebase.initializeApp(firebaseConfig),{
    persistence:getReactNativePersistence(AsyncStorage),
   })
}
export { firebase };
