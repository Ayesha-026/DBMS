const express = require("express");
const cors = require("cors");

const mongoose = require("mongoose");
const Quiz=require("./models/Quiz");

require("dotenv").config();

const aiRoutes =
require("./routes/aiRoutes");
//socket io setup
const app = express();
//middleware
app.use(cors());
app.use(express.json());
app.use(
  "/api/ai",
  aiRoutes
);

const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});
const rooms={};
const liveScores={};
const questionState={};
const roomTimers={};
const responseTimes = {};
//send qustion function
function sendQuestion(io, roomId, quiz) {

  const state = questionState[roomId];

  const question =
    quiz.questions[state.currentQuestion];

  if (!question) {

  const finalScores =
    liveScores[roomId];

  const winner =
    Object.entries(finalScores)

      .sort((a, b) => b[1] - a[1])[0];

  io.to(roomId).emit(
    "quizEnded",
    {
      winner,
      scores: finalScores,
    }
  );

  return;

}
  // Reset state
  state.answeredUsers = [];
  state.active = true;

  // Send question
  io.to(roomId).emit("newQuestion", {
    question,
    questionIndex: state.currentQuestion,
  });

  // Start timer
  let timeLeft = 10;

  const timer = setInterval(() => {
    roomTimers[roomId] = timeLeft;

    io.to(roomId).emit(
      "timerUpdate",
      timeLeft
    );

    timeLeft--;

    if (timeLeft < 0) {
      io.to(roomId).emit("timeUp");

      clearInterval(timer);

      state.active = false;

      // Next question
      state.currentQuestion++;

      setTimeout(() => {
        sendQuestion(io, roomId, quiz);
      }, 2000);

    }

  }, 1000);

}
//socket event
io.on("connection", (socket) => {

  console.log("User connected:", socket.id);
//join room
socket.on(
  "joinRoom",
  ({
    roomId,
    username
  }) => {

    socket.join(roomId);

    if (!rooms[roomId]) {

      rooms[roomId] = [];

    }

    rooms[roomId].push({
      id: socket.id,
      username,
    });

    io.to(roomId).emit(
      "roomPlayers",
      rooms[roomId]
    );

    console.log(
      `${username}
       joined ${roomId}`
    );

  }
);
//start quiz event
socket.on("startQuiz", async ({
  roomId,
  quizId
}) => {

  console.log(
    `Quiz started in room ${roomId}`
  );

  if (
    !mongoose.Types.ObjectId
      .isValid(quizId)
  ) {

    return socket.emit(
      "errorMessage",
      "Invalid Quiz ID"
    );

  }

  const quiz =
    await Quiz.findById(quizId);

  if (!quiz) {
    return;
  }

  questionState[roomId] = {
    answeredUsers: [],
    active: true,
    currentQuestion: 0,
  };
  liveScores[roomId] = {};

  rooms[roomId] = [];

  responseTimes[roomId] = {};
  sendQuestion(io, roomId, quiz);

});
//submit answer event
socket.on("submitAnswer", ({
  roomId,
  username,
  answer,
  correctAnswer
}) => {

  // Question inactive
  if (!questionState[roomId]?.active) {
    return;
  }

  // Already answered
  if (
    questionState[roomId]
      .answeredUsers.includes(username)
  ) {
    return;
  }

  // Mark as answered
  questionState[roomId]
    .answeredUsers.push(username);

  // Create room score object
  if (!liveScores[roomId]) {
    liveScores[roomId] = {};
  }

  // Create player score
  if (!liveScores[roomId][username]) {
    liveScores[roomId][username] = 0;
  }

  // Check answer
  if (answer === correctAnswer) {

  liveScores[roomId][username]++;

    if (!responseTimes[roomId][username]) {

      responseTimes[roomId][username] = 0;

    }

  responseTimes[roomId][username]
    += (10 - roomTimers[roomId]);

  }

  // Broadcast scores
  io.to(roomId).emit(
    "scoreUpdate",
    liveScores[roomId]
  );

});

socket.on("disconnect", () => {

  for (
      const roomId in rooms
    ) {

      rooms[roomId] =
        rooms[roomId]
          .filter(
            (player) =>
              player.id !==
              socket.id
          );

      io.to(roomId).emit(
        "roomPlayers",
        rooms[roomId]
      );

    }

  console.log("User disconnected");

});

});

//routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/quiz", require("./routes/quizRoutes"));

//Mongo connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

server.listen(5000, () => {
  console.log("Server running on port 5000");
});