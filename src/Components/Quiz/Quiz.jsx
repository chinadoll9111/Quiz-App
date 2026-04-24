import React, { useRef, useState } from 'react'
import './Quiz.css'
import { data } from '../../assets/data';

const Quiz = () => {

    const [category, setCategory] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [index, setIndex] = useState(0);
    const [question, setQuestion] = useState(null);
    const [lock, setLock] = useState(false);
    const [score, setScore] = useState(0);
    const [result, setResult] = useState(false);

    const Option1 = useRef(null);
    const Option2 = useRef(null);
    const Option3 = useRef(null);
    const Option4 = useRef(null);

    const option_array = [Option1, Option2, Option3, Option4];

    // 🔀 Shuffle function
    const shuffleArray = (array) => {
        return [...array].sort(() => Math.random() - 0.5);
    };

    // 🚀 Start quiz
    const startQuiz = (selectedCategory) => {
        const shuffled = shuffleArray(data[selectedCategory]);
        const selected = shuffled.slice(0, 10);

        setCategory(selectedCategory);
        setQuestions(selected);
        setQuestion(selected[0]);
    };

    const checkAns = (e, ans) => {
        if (lock === false) {
            if (question.ans === ans) {
                e.currentTarget.classList.add('correct');
                setScore(prev => prev + 1);
            } else {
                e.currentTarget.classList.add('wrong');
                option_array[question.ans - 1].current.classList.add('correct');
            }
            setLock(true);
        }
    };

    const next = () => {
        if (!lock) return;

        if (index === questions.length - 1) {
            setResult(true);
            return;
        }

        const newIndex = index + 1;
        setIndex(newIndex);
        setQuestion(questions[newIndex]);
        setLock(false);

        option_array.forEach((option) => {
            option.current.classList.remove('correct');
            option.current.classList.remove('wrong');
        });
    };

    const reset = () => {
        setCategory(null);
        setQuestions([]);
        setIndex(0);
        setQuestion(null);
        setLock(false);
        setScore(0);
        setResult(false);
    };

    return (
        <div className='container'>
            <h1>Quiz App</h1>
            <hr />

            {/* 🟣 CATEGORY SCREEN */}
            {!category && (
                <div className="category-screen">
    <h2>Select Category</h2>

    <div className="card-grid">
        <button className="card" onClick={() => startQuiz('coding')}>
            <img src="/images/coding.jpg" alt="coding" />
            <span className="card-text">💻 Tech & Coding</span>
        </button>

        <button className="card" onClick={() => startQuiz('bible')}>
            <img src="/images/bible.jpg" alt="bible" />
            <span className="card-text">📖 Bible & Faith</span>
        </button>

        <button className="card" onClick={() => startQuiz('music')}>
            <img src="/images/music.jpg" alt="music" />
            <span className="card-text">🎵 Music & Entertainment</span>
        </button>

        <button className="card" onClick={() => startQuiz('movies')}>
            <img src="/images/movies.jpg" alt="movies" />
            <span className="card-text">🎬 Movies & TV Shows</span>
        </button>

        <button className="card" onClick={() => startQuiz('sports')}>
            <img src="/images/sports.jpg" alt="sports" />
            <span className="card-text">⚽ Sports & Games</span>
        </button>

        <button className="card" onClick={() => startQuiz('life')}>
            <img src="/images/life.jpg" alt="life" />
            <span className="card-text">🌍 Life & <br/>General Knowledge</span>
        </button>
    </div>
</div>
            )}

            {/* 🟢 QUIZ SCREEN */}
            {category && !result && question && (
                <>
                    <h2>{index + 1}. {question.question}</h2>

                    <ul>
                        <li ref={Option1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
                        <li ref={Option2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
                        <li ref={Option3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
                        <li ref={Option4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
                    </ul>

                    <button onClick={next}>Next</button>
                    <div className="index">{index + 1} of {questions.length}</div>
                </>
            )}

            {/* 🟡 RESULT SCREEN */}
            {result && (
                <>
                    <h2 className='score'>Your score is {score} / {questions.length}</h2>
                    <button onClick={reset}>Play Again</button>
                </>
            )}
        </div>
    )
}

export default Quiz;