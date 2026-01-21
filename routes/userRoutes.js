const router = require("express").Router();
const User = require("../models/User");
const { signToken } = require("../utils/auth");

router.post("/signup", async (req, res) => {
  try {
    const user = await User.create(req.body);
    const token = signToken(user);
    return res.json({ token, user });
  } catch (err) {
    return res.status(400).json({ message: "Signup failed", error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Incorrect email or password" });

    const valid = await user.isCorrectPassword(password);
    if (!valid) return res.status(400).json({ message: "Incorrect email or password" });

    const token = signToken(user);
    return res.json({ token, user });
  } catch (err) {
    return res.status(500).json({ message: "Login failed", error: err.message });
  }
});

module.exports = router;
