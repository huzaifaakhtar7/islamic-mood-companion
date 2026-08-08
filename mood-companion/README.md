# ☪️ Islamic Mood Companion — Sukoon

A beautiful interactive web app that provides an **Ayah, Hadith, and gentle practical steps** based on the user's current mood.

The project combines an Islamic-inspired visual design with fundamental **Data Structures & Algorithms (DSA)** concepts in JavaScript.

## ✨ Features

- 😊 Select different moods such as Happy, Sad, Anxiety, Stress, Fear, Lonely, Confused, and more.
- 📖 Displays a related Ayah.
- 🕊️ Displays a related Hadith.
- 💡 Provides gentle suggested steps for the selected mood.
- 🕒 Keeps the last 6 searched moods using a **Queue (FIFO)**.
- ⤺ Provides a Back feature using a **Stack (LIFO)**.
- 🔤 Sorts moods alphabetically using a custom **Merge Sort**.
- ⌨️ Supports closing panels with the `Escape` key.
- 📱 Responsive interface.
- ♿ Includes keyboard focus states and reduced-motion support.

## 🧠 DSA Concepts Used

### Array
Mood information is stored in `moodDatabase`.

### Queue — FIFO
`MoodQueue` stores recent mood searches and keeps a maximum of six items.

### Stack — LIFO
`MoodStack` stores viewed moods and powers the Back button.

### Merge Sort
Moods are sorted alphabetically using a custom Merge Sort implementation with **O(n log n)** time complexity.

### Linear Search
`findMood()` searches the mood database for a selected mood.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- DOM Manipulation
- Data Structures & Algorithms
- Google Fonts

## 📂 Project Structure

```text
mood-companion/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 How to Run

No installation or dependencies are required.

1. Download or clone this repository.
2. Open the `mood-companion` folder.
3. Open `index.html` in any modern web browser.

## 🎯 Learning Goals

This project demonstrates:

- JavaScript arrays and objects
- Classes and OOP concepts
- Queue and Stack implementation
- Searching and sorting algorithms
- DOM manipulation
- Event handling
- Responsive CSS
- Project organization

## 📸 Screenshot

Add a screenshot here:

```markdown
![Islamic Mood Companion Screenshot](screenshot.png)
```

## ⚠️ Note

This is a software-development and learning project. Religious references should be independently verified from reliable sources before being used for formal religious guidance.

## 👨‍💻 Author

**Your Name**

---

Made with HTML, CSS & JavaScript.
