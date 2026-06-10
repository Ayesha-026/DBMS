const express =
require("express");

const router =
express.Router();

const OpenAI =
require("openai");

const client =
new OpenAI({

  apiKey:
  process.env.OPENAI_API_KEY,

  baseURL:
  "https://api.groq.com/openai/v1",

});

router.post(
  "/generate",
  async (req, res) => {

    try {

      const { topic } =
        req.body;
    
      console.log(
        "Generating AI quiz..."
        );
      const completion =
      await client.chat.completions.create({

        model:
"llama-3.3-70b-versatile",

        messages: [

          {
            role: "system",

            content:
            `
            Generate 5 multiple choice quiz questions.
            Return ONLY valid JSON array.
            No markdown.
            No explanation.
            Format:
            [
                {
                    "question": "",
                    "options": [
                    "",
                    "",
                    "",
                    ""
                    ],
                    "correctAnswer": ""
                }
            ]
            `
          },

          {
            role: "user",

            content:
            `Topic: ${topic}`,
          },

        ],

      });

      const text =
      completion
      .choices[0]
      .message.content;

      console.log(text);

      const cleanText =
        text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

        const quiz =
        JSON.parse(cleanText);

      res.json(quiz);

    } catch (error) {

      res.status(500).json({
        error:
        error.message,
      });

    }

  }
);

module.exports = router;