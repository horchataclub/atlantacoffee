import firebase from "firebase";

const firebaseApp = firebase.initializeApp({

    apiKey: "AIzaSyD_u4h9uqnaOOT7OrlGupAGfAlXnov2_4A",
    authDomain: "atlanta-coffee.firebaseapp.com",
    databaseURL: "https://atlanta-coffee.firebaseio.com",
    projectId: "atlanta-coffee",
    storageBucket: "atlanta-coffee.appspot.com",
    messagingSenderId: "860562289520",
    appId: "1:860562289520:web:def81137592b165b7395b5",
    measurementId: "G-GW6JHJT3CV"
  
});

const db = firebaseApp.firestore();

export { db };