import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-800 text-white flex flex-col items-center justify-center">

      <h1 className="text-6xl font-bold mb-4">
         QuizMinds
      </h1>

      <p className="text-xl mb-10">
        Real-Time Multiplayer AI Quiz Platform
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 hover:bg-blue-700 p-6 rounded-2xl text-xl font-bold shadow-lg"
        >
           Login
        </button>

        <button
          onClick={() => navigate("/register")}
          className="bg-green-600 hover:bg-green-700 p-6 rounded-2xl text-xl font-bold shadow-lg"
        >
           Register
        </button>

        <button
          onClick={() => navigate("/quiz")}
          className="bg-yellow-500 hover:bg-yellow-600 p-6 rounded-2xl text-xl font-bold shadow-lg"
        >
           Join Quiz
        </button>

        <button
          onClick={() => navigate("/admin")}
          className="bg-purple-600 hover:bg-purple-700 p-6 rounded-2xl text-xl font-bold shadow-lg"
        >
           Create Quiz
        </button>

      </div>

    </div>
  );
}

export default Home;