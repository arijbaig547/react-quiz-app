import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const [questionCount, setQuestionCount] = useState(0);
  const totalQuestions = 5;
  const [quizOver, setQuizOver] = useState(false);

  useEffect(() => {
    fetchQuestion();
  }, []);

  async function fetchQuestion() {
    if (questionCount >= totalQuestions) {
      setQuizOver(true);
      return;
    }

    try {
      let resp = await fetch("https://the-trivia-api.com/v2/questions");
      let data = await resp.json();

      let q = data[0];
      let allOptions = shuffleArray([q.correctAnswer, ...q.incorrectAnswers]);

      setQuestion(q.question.text);
      setCorrectAnswer(q.correctAnswer);
      setOptions(allOptions);
      setSelected(null);
      setQuestionCount((prev) => prev + 1);
    } catch (error) {
      setQuestion("Error loading question...");
      setOptions([]);
    }
  }

  function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  function checkAnswer(option) {
    if (selected) return; 
    setSelected(option);

    if (option === correctAnswer) {
      setScore((prev) => prev + 1);
    }
  }

  function resetQuiz() {
    setScore(0);
    setSelected(null);
    setCorrectAnswer("");
    setQuestion("");
    setOptions([]);
    setQuestionCount(0);
    setQuizOver(false);
    fetchQuestion(); 
  }

  return (
    <div>
      <h1>Quiz App Using React</h1>

      {quizOver ? (
        <div>
          <h2>Quiz Over!</h2>
          <p>Your final score: {score} / {totalQuestions}</p>
          <button onClick={resetQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <>
          <p>Score: {score}</p>
          <p>Question {questionCount} of {totalQuestions}</p>
          <p>Q: {question}</p>

          <ul>
            {options.map((opt, index) => (
              <li
                key={index}
                onClick={() => checkAnswer(opt)}
                style={{
                  cursor: "pointer",
                  background:
                    selected === opt
                      ? opt === correctAnswer
                        ? "lightgreen"
                        : "lightcoral"
                      : "",
                }}
              >
                {opt}
              </li>
            ))}
          </ul>

          <button onClick={fetchQuestion} disabled={!selected}>
            Next Question
          </button>
        </>
      )}
    </div>
  );
}

export default App;
