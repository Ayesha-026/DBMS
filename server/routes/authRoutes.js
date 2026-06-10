const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", (req, res) => {
  res.send("Auth route working");
});

//register route
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    //creates mdb doc
    const hashedPassword= await bcrypt.hash(password,10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});
//login route code
router.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }
    //jwt authentication
    const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

res.status(200).json({
  message: "Login successful",
  token,
});

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
});

 //protected route 
    router.get("/profile", authMiddleware, (req, res) => {

  res.json({
    message: "Protected profile accessed",
    user: req.user,
  });

});
module.exports = router;