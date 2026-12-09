// Configuración de Firebase y exportación de la instancia de Firestore
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkrNmiAbPk9t2-Hd5jP-6ubfzSg4B2SNU",
  authDomain: "perdomojesusparcial.firebaseapp.com",
  projectId: "perdomojesusparcial",
  storageBucket: "perdomojesusparcial.firebasestorage.app",
  messagingSenderId: "341954660368",
  appId: "1:341954660368:web:402ef2e0eb0375dbf8a295"
};

const app = initializeApp(firebaseConfig);

// Referencia a Cloud Firestore: se importa en los componentes que leen o escriben datos
export const db = getFirestore(app);
