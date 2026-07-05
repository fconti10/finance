  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCb_TtMoBpgVJbzMuy5uEgCBLJLqHQDQLU",
    authDomain: "homefinance-2c834.firebaseapp.com",
    projectId: "homefinance-2c834",
    storageBucket: "homefinance-2c834.firebasestorage.app",
    messagingSenderId: "139896066452",
    appId: "1:139896066452:web:f299f0afe1fa80ba163f81",
    measurementId: "G-972K095F3W"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  const db = getFirestore(app);

  let item_description = document.getElementById("description");
  let item_amount = document.getElementById("amount");
  let add_expense_button = document.getElementById("add-expense");
  let modify_expense_button = document.getElementById("modify-expense");
  let list = document.getElementById("expense-list");

  async function add_expense() {
    let item_description_value = item_description.value;
    let item_amount_value = item_amount.value;
    if (item_description_value && item_amount_value) {
      try {
        const docRef = await addDoc(collection(db, "expenses"), {
          description: item_description_value,
          amount: parseFloat(item_amount_value),
          timestamp: serverTimestamp()
        });
        console.log("Document written with ID: ", docRef.id);
        item_description.value = "";
        item_amount.value = "";
      } catch (e) {
        console.error("Error adding document: ", e);
      }
    } else {
      alert("Please fill in both fields.");
    }
  }
  add_expense_button.addEventListener("click", 
        add_expense);
      
   