  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
  import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
    onSnapshot,
    query,
    orderBy
  } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyCb_TtMoBpgVJbzMuy5uEgCBLJLqHQDQLU",
    authDomain: "homefinance-2c834.firebaseapp.com",
    projectId: "homefinance-2c834",
    storageBucket: "homefinance-2c834.firebasestorage.app",
    messagingSenderId: "139896066452",
    appId: "1:139896066452:web:f299f0afe1fa80ba163f81",
    measurementId: "G-972K095F3W"
  };

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getFirestore(app);
  const expensesCollection = collection(db, "expenses");

  const item_description = document.getElementById("description");
  const item_amount = document.getElementById("amount");
  const add_expense_button = document.getElementById("add-expense");
  const list = document.getElementById("expense-list");

  function renderExpenses(snapshot) {
    list.innerHTML = "";

    snapshot.forEach((docSnapshot) => {
      const expense = docSnapshot.data();
      const listItem = document.createElement("li");
      listItem.className = "expense-item";
      listItem.innerHTML = `
        <span>${expense.description}</span>
        <strong>$${Number(expense.amount).toFixed(2)}</strong>
      `;
      list.appendChild(listItem);
    });
  }

  function loadExpenses() {
    const q = query(expensesCollection, orderBy("timestamp", "desc"));
    onSnapshot(q, (snapshot) => {
      renderExpenses(snapshot);
    });
  }

  async function add_expense() {
    const item_description_value = item_description.value.trim();
    const item_amount_value = item_amount.value.trim();

    if (!item_description_value || !item_amount_value) {
      alert("Please fill in both fields.");
      return;
    }

    try {
      await addDoc(expensesCollection, {
        description: item_description_value,
        amount: parseFloat(item_amount_value),
        timestamp: serverTimestamp()
      });

      item_description.value = "";
      item_amount.value = "";
      console.log("Expense saved to Firestore.");
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Unable to save expense right now.");
    }
  }

  add_expense_button.addEventListener("click", add_expense);

  [item_description, item_amount].forEach((field) => {
    field.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        add_expense();
      }
    });
  });

  loadExpenses();
      
   