# 🧠 Quiz App

A simple and interactive Quiz Application built with React.  
It allows users to answer multiple-choice questions and see their final score at the end.

---

## 🚀 Features

- 📌 Multiple-choice questions (MCQs)
- ✅ Instant feedback (correct answers turn green, wrong answers turn red)
- 🔒 Prevents multiple answers for the same question
- ➡️ Next button to navigate through questions
- 📊 Final score display
- 🔄 Reset button to restart the quiz

---

## 🛠️ Built With

- React (useState, useRef)
- CSS (for styling and animations)
- JavaScript (logic handling)

---

## 📂 Project Structure


src/
│
├── components/
│ └── Quiz/
│ ├── Quiz.jsx
│ └── Quiz.css
│
├── assets/
│ └── data.js
│
└── App.js


---

## 🧩 How It Works

- Questions are stored in a `data.js` file.
- Each question has 4 options and one correct answer.
- When a user selects an answer:
  - Correct → turns green
  - Wrong → turns red + highlights correct answer
- User clicks **Next** to move forward.
- At the end, the total score is displayed.

---

## ▶️ Getting Started

### 1. Clone the repository

git clone https://github.com/chinadoll9111/Quiz-App


### 2. Install dependencies

npm install


### 3. Run the app

npm start


---

## 📸 Screenshots

<p align="center">
  <img src="assets/frontpage.png" width="400" />
  <img src="assets/rightanswer.png" width="400" />
  <img src="assets/wronganswer.png" width="400" />
  <img src="assets/result.png" width="400" />
</p>
---

## 💡 Future Improvements

- Add timer for each question ⏱️
- Add categories (HTML, CSS, JavaScript)
- Add difficulty levels
- Store high scores
- Add sound effects 🎵

---

## 🙌 Acknowledgements

This project was built as part of learning React and improving frontend development skills.

---

## 📄 License

This project is open source and free to use.