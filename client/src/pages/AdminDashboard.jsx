import { useState }
from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function AdminDashboard() {

  const [title, setTitle]
    = useState("");
    
  const [topic, setTopic]
    = useState("");
  const [quizCreated, setQuizCreated]
    = useState(false);
  
  const navigate = useNavigate();
    const [questions,
        setQuestions]
        = useState([
        {
         question: "",
         options: "",
         correctAnswer: "",
        },
     ]);
    
const handleQuestionChange = (
  index,
  field,
  value
) => {

  const updatedQuestions =
    [...questions];

  updatedQuestions[index][field]
    = value;

  setQuestions(
    updatedQuestions
  );

};
const addQuestion = () => {

  setQuestions([
    ...questions,

    {
      question: "",
      options: "",
      correctAnswer: "",
    },
  ]);

};
//ai functions
const generateAIQuiz =
async () => {

  try {

    const res =
    await API.post(
      "/ai/generate",
      {
        topic,
      }
    );
    console.log(res.data);

    setQuestions(

  res.data.map((q) => ({

    question:
      q.question,

    options:
      q.options.join(","),

    correctAnswer:
      q.correctAnswer,

  }))

);

  } catch (error) {

    console.log(error);

    alert(
        error.response?.data?.error
        || error.message
    );
  }

};
const startQuiz = () => {

  navigate("/quiz");

};
//create quiz
  const createQuiz =
    async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

    const quizData = {
        title,
        questions: questions.map(
            (q) => ({
             question:
                q.question,
            options:
                q.options.split(","),
            correctAnswer:
                q.correctAnswer,
            })
        ),
    };

      const res =
        await API.post(
          "/quiz/create",
          quizData,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      alert(
        "Quiz Created Successfully"
      );
      setQuizCreated(true);
      console.log(res.data);

    } catch (error) {

      alert(
        error.response?.data
          ?.message
        || error.message
      );

    }

  };

  return (

    <div
      className="
      min-h-screen
      bg-gray-900
      text-white
      flex
      items-center
      justify-center
      "
    >

      <div
        className="
        bg-gray-800
        p-10
        rounded-2xl
        w-[500px]
        shadow-2xl
        "
      >

        <h1
          className="
          text-4xl
          font-bold
          mb-8
          text-center
          "
        >
          Create Quiz
        </h1>

        <input
          type="text"
          placeholder="Quiz Title"
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          className="
          w-full
          p-3
          rounded-xl
          bg-gray-700
          mb-4
          outline-none
          "
        />

        <input
            type="text"
            placeholder="
            Enter Quiz Topic
            "

            onChange={(e) =>
                setTopic(
                e.target.value
                )
            }

            className="
            w-full
            p-3
            rounded-xl
            bg-gray-700
            mb-4
            outline-none
            "
        />
        <button
        onClick={generateAIQuiz}

        className="
        w-full
        bg-purple-500
        hover:bg-purple-600
        py-3
        rounded-xl
        text-lg
        mb-6
        transition
        "
    >

  🧠 Generate AI Quiz

</button>

        {questions.map(
  (q, index) => (

  <div
    key={index}
    className="
    bg-gray-700
    p-4
    rounded-xl
    mb-6
    "
  >

    <h2
      className="
      text-xl
      font-bold
      mb-4
      "
    >
      Question {index + 1}
    </h2>

    <input
  type="text"

  value={q.question}

  onChange={(e) =>
    handleQuestionChange(
      index,
      "question",
      e.target.value
    )
  }

  className="
  w-full
  p-3
  rounded-xl
  bg-gray-600
  mb-4
  outline-none
  "
/>

<input
  type="text"

  value={q.options}

  onChange={(e) =>
    handleQuestionChange(
      index,
      "options",
      e.target.value
    )
  }

  className="
  w-full
  p-3
  rounded-xl
  bg-gray-600
  mb-4
  outline-none
  "
/>

<input
  type="text"

  value={q.correctAnswer}

  onChange={(e) =>
    handleQuestionChange(
      index,
      "correctAnswer",
      e.target.value
    )
  }

  className="
  w-full
  p-3
  rounded-xl
  bg-gray-600
  outline-none
  "
/>

  </div>

))}

<button

  onClick={addQuestion}

  className="
  w-full
  bg-blue-500
  hover:bg-blue-600
  py-3
  rounded-xl
  text-lg
  mb-4
  transition
  "

>

  Add Question

</button>

        <button
          onClick={createQuiz}
          className="
          w-full
          bg-green-500
          hover:bg-green-600
          py-3
          rounded-xl
          text-lg
          transition
          "
        >
          Create Quiz
        </button>

        {quizCreated && (
          <button
            onClick={startQuiz}
            className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-6
            py-3
            rounded-xl
            mt-4
            "
          >
            Start Quiz
          </button>
        )}
        
      </div>

    </div>

  );

}

export default AdminDashboard;