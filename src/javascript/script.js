import { User } from "./user.js";

// Ledger Balance System

const person = new User("Bin Rashid", "Muhamad Abu Bakar");

const greeting = document.getElementById("greeting");
greeting.textContent = `Welcome, ${person.fullname}!`;

const expenses = ["food", "rent", "others", "saving"];

const btn = document.querySelector("button");
btn.addEventListener("click", (event) => {
  console.log("Clicked:", event.detail);
  function calculate() {
    const salary = Number(document.getElementById("salary").value) || 0;
  
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
      const val = Number(document.getElementById(expenses[i]).value) || 0;
      total += val;
    }
  
    const balance = salary - total;
    const percent = (balance / salary) * 100;
  
    const result = document.getElementById("result");
    result.textContent = `Net Balance: $${balance} (${
      percent.toFixed(1) + '%'
    } of income)`;
  
    result.style.backgroundColor = balance >= 0 ? "#d4edda" : "#f8d7da";
    result.style.color = balance >= 0 ? "#155724" : "#721c24";
  }
  calculate()
});
