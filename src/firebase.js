import firebase from "firebase/compat/app";
import "firebase/compat/database"; 
const firebaseConfig = {
  apiKey: "AIzaSyCWf8ELn5Yg76UOzwawQ6V6z6gxavqzD_8",
  authDomain: "react-contact-2-7a81c.firebaseapp.com",
  projectId: "react-contact-2-7a81c",
  storageBucket: "react-contact-2-7a81c.firebasestorage.app",
  messagingSenderId: "377113234147",
  appId: "1:377113234147:web:3962c45e7ae936c07a53d6"
};

 
  
  const app = firebase.initializeApp(firebaseConfig);


  const  database = app.database();

  export { database };