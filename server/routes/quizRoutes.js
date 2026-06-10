const router = require("express").Router();
const Quiz = require("../models/Quiz");
const Score= require("../models/Score");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", (req, res) => {
  res.send("Quiz route working");
});

router.post("/create", async (req, res) => {

  try {

    const { title, questions } = req.body;

    const quiz = new Quiz({
      title,
      questions,
    });

    await quiz.save();

    res.status(201).json({
      message: "Quiz created successfully",
      quiz,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});
router.get("/all", async (req, res) => {

  try {

    const quizzes = await Quiz.find();

    res.status(200).json(quizzes);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});
//LeaderBoard Route
router.get("/leaderboard", async (req, res) => {

  try {

    const leaderboard = await Score.find()
      .populate("user", "name")
      .populate("quiz", "title")
      .sort({ score: -1 });

    res.status(200).json(leaderboard);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});
router.get("/:id", async (req, res) => {

  try {

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    res.status(200).json(quiz);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});
//Submit route
router.post("/:id/submit", authMiddleware, async (req, res) => {

  try {

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const { answers } = req.body;

    let score = 0;

    quiz.questions.forEach((question, index) => {

      if (question.correctAnswer === answers[index]) {
        score++;
      }

    });

    const newScore = new Score({
    user: req.user.id,
    quiz: quiz._id,
    score,
    });

    await newScore.save();

    res.status(200).json({
    totalQuestions: quiz.questions.length,
    score,
    });
  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;