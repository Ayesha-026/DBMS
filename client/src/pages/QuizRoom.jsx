import { useEffect, useState }
from "react";

import { io }
from "socket.io-client";

const socket =
  io("http://localhost:5000");

function QuizRoom() {

  const [username, setUsername] =
    useState("");

  const [roomId, setRoomId] =
    useState("");

  const [question, setQuestion] =
    useState("");

  const [options, setOptions] =
    useState([]);

  const [timer, setTimer] =
    useState("--");

  const [scores, setScores] =
    useState({});
  const [selectedAnswer,
  setSelectedAnswer]
  = useState("");

  const [answerStatus,
  setAnswerStatus]
  = useState("");
  
  const [finalResults,
  setFinalResults]
  = useState([]);

  const [isHost,
  setIsHost]
  = useState(false);

  const [quizStarted,
  setQuizStarted]
  = useState(false);

  const [players,
  setPlayers]
  = useState([]);

  const [quizId, setQuizId] =
    useState("");

  // Join room
  const joinRoom = () => {

    socket.emit("joinRoom", {
      username,
      roomId,
    });

  };

  // Start quiz
  const startQuiz = () => {

    socket.emit("startQuiz", {
      roomId,
      quizId,
    });

  };

  // Submit answer
  const submitAnswer = (
  option
) => {

  if (selectedAnswer) return;

  setSelectedAnswer(option);

  if (
    option ===
    question.correctAnswer
  ) {

    setAnswerStatus("correct");

  } else {

    setAnswerStatus("wrong");

  }

  socket.emit(
    "submitAnswer",
    {
      roomId,
      username,
      answer: option,
      correctAnswer:
        question.correctAnswer,
    }
  );

};

  useEffect(() => {

    // Players update
    socket.on(
      "roomPlayers",
      (players) => {

        setPlayers(players);

      }
    );

    // New question
    socket.on(
      "newQuestion",
      (data) => {
        setQuizStarted(true);
        setQuestion(data.question);
        setSelectedAnswer("");
        setAnswerStatus("");

        setOptions(
          data.question.options
        );

      }
    );

    // Timer
    socket.on(
      "timerUpdate",
      (time) => {

        setTimer(time);

      }
    );

    // Scores
    socket.on(
      "scoreUpdate",
      (scores) => {

        setScores(scores);

      }
    );

    // Quiz end
socket.on(
  "quizEnded",
  (data) => {

    const sortedResults =
      Object.entries(
        data.scores
      )

      .sort(
        (a, b) =>
          b[1] - a[1]
      );

    setFinalResults(
      sortedResults
    );

    setQuestion({
      question:
        " Quiz Finished!"
    });

    setOptions([]);

  }
);

    socket.on("timeUp", () => {

    setQuestion({
      question: "⏰ Time Up!"
    });

    setOptions([]);

  });

  socket.on(
  "roomPlayers",
  (playersList) => {

    setPlayers(
      playersList
    );

  }
);

  }, []);

return (

  <div
    className="
    min-h-screen
    bg-gray-900
    text-white
    p-6
    "
  >

    <div
      className="
      max-w-6xl
      mx-auto
      grid
      grid-cols-1
      md:grid-cols-3
      gap-6
      "
    >

      {/* LEFT PANEL */}
      <div
        className="
        bg-gray-800
        p-6
        rounded-2xl
        shadow-xl
        "
      >

        <h1
          className="
          text-3xl
          font-bold
          mb-6
          "
        >
          Quiz Room 🎮
        </h1>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) =>
            setUsername(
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
          placeholder="Room ID"
          onChange={(e) =>
            setRoomId(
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
          onClick={joinRoom}
          className="
          w-full
          bg-blue-500
          hover:bg-blue-600
          py-3
          rounded-xl
          mb-4
          transition
          "
        >
          Join Room
        </button>


        <input
          type="text"
          placeholder="Quiz ID"
          onChange={(e) =>
            setQuizId(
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
        {isHost &&(
        <button
          onClick={startQuiz}
          className="
          w-full
          bg-green-500
          hover:bg-green-600
          py-3
          rounded-xl
          transition
          "
        >
          Start Quiz
        </button>
        )}

        <div className="mt-8">
          <h2
          className="
          text-2xl
          font-bold
          mb-4
          "
        >
          Players Joined 👥
        </h2>

      {players.map(
        (player, index) => (
        <div
          key={index}
          className="
          bg-gray-700
          p-3
          rounded-xl
          mb-2
          "
        >

        {player.username}

      </div>
    ))}
  </div>

      </div>

      {/* CENTER PANEL */}
      <div
        className="
        md:col-span-1
        bg-gray-800
        p-6
        rounded-2xl
        shadow-xl
        text-center
        "
      >

        <div
          className="
          flex
          justify-center
          mb-8
          "
        >

        <div
          className={`
          w-28
          h-28
          rounded-full
          flex
          items-center
          justify-center
          text-4xl
          font-bold
          border-8

          ${timer > 5
            ? "border-green-500 text-green-400"

            : timer > 2
            ? "border-yellow-500 text-yellow-400"

            : "border-red-500 text-red-400"}

            animate-pulse
            `}
          >

          {timer}

      </div>

  </div>
        
        {finalResults.length > 0 && (

  <div className="mb-8">

    <h1
      className="
      text-4xl
      font-bold
      text-yellow-400
      mb-6
      "
    >
      🏆 Winners
    </h1>

    <div className="space-y-4">

      {finalResults
        .slice(0, 3)
        .map(
          ([user, score],
          index) => (

        <div
          key={index}
          className={`
          p-4
          rounded-xl
          font-bold
          text-xl

          ${index === 0
            ? "bg-yellow-500"

            : index === 1
            ? "bg-gray-400"

            : "bg-orange-600"}
          `}
        >

          {index === 0 && "🥇"}
          {index === 1 && "🥈"}
          {index === 2 && "🥉"}

          {" "}
          {user}

        </div>

      ))}

    </div>

  </div>

)}

{!quizStarted && (

  <div
    className="
    text-center
    py-10
    "
  >

    <h1
      className="
      text-3xl
      font-bold
      text-yellow-400
      mb-4
      "
    >
      Waiting Lobby
    </h1>

    <p
      className="
      text-gray-300
      text-lg
      "
    >
      Waiting for host
      to start the quiz...
    </p>

  </div>

)}
    {quizStarted &&(
      <>
        <h2
          className="
          text-2xl
          font-bold
          mb-8
          "
        >
          {question.question}
        </h2>

        <div
          className="
          grid
          grid-cols-1
          gap-4
          "
        >

          {options.map(
            (option, index) => (

            <button
              key={index}
              onClick={() =>
                submitAnswer(
                  option
                )
              }
              className={`
                p-4
                rounded-xl
                text-lg
                font-semibold
                transition

                ${selectedAnswer === option

                ? answerStatus === "correct"

                  ? "bg-green-500"

                  : "bg-red-500"

                : "bg-blue-500 hover:bg-blue-600"}
`}
            >
              {option}
            </button>

          ))}

        </div>
      </>
    )}
      </div>

      {/* RIGHT PANEL */}
      <div
        className="
        bg-gray-800
        p-6
        rounded-2xl
        shadow-xl
        "
      >

        <h2
          className="
          text-2xl
          font-bold
          mb-6
          "
        >
          Leaderboard 
        </h2>

        {Object.entries(scores)

          .sort(
            (a, b) =>
              b[1] - a[1]
          )

          .map(
            ([user, score],
            index) => (

            <div
              key={index}
              className="
              bg-gray-700
              p-4
              rounded-xl
              mb-3
              flex
              justify-between
              "
            >

              <span>
                {index + 1}
                {" "}
                {user}
              </span>

            </div>

        ))}

      </div>

    </div>

  </div>

);

}

export default QuizRoom;