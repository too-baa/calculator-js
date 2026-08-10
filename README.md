# 🧮 Simple JS Calculator

A lightweight, web-based calculator. I built the functionality and state logic in Vanilla JavaScript, while using AI to design the UI layout.

---

## 💡 How the JS Logic Works

Instead of relying on heavy frameworks or external libraries, all the calculation logic is written in custom JavaScript:

* **Preventing Duplicate Operators:** Check if the last typed character is already an operator (`+`, `-`, `*`, `/`) so users can't enter back-to-back operators like `5++2`.
* **Smart Zero Handling:** Automatically replaces the initial `0` on the display when a number is pressed instead of appending to it (e.g., showing `5` instead of `05`).
* **Backspace & Clear:** Clears the display back to `0` or deletes the last entered character one step at a time, resetting safely if an `Error` state occurs.
* **Evaluation:** Uses basic JS evaluation wrapped in a `try...catch` block to handle math expressions and display `"Error"` gracefully if something invalid is entered.

---

## 🎨 UI & Design

The visual design and HTML/CSS layout were generated using AI to keep things modern and clean, letting me focus on making the interactive JavaScript work smoothly.

---

## 🚀 How to Try It

1. Download or clone this repo.
2. Double-click `index.html` to open it in your browser.
3. No setup, servers, or installations needed!

---

## 🔮 What I'm Adding Next

* Supporting percentages and square roots
* Adding a calculation history panel
