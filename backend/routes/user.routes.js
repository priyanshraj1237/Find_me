import express from "express";
const router = express.Router();

router.post("/register", (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);

  res.status(201).json({
    message: "User registered successfully",
    email,
    password,
  });
});

router.get("/logn", (req, res) => {
  res.json({
    message: "you are in login page...",
  });
});

import user from "../components/user.components.js";
router.post("/signup", user.signup);
router.post("/login", user.login);
router.post("/logout", user.logout);

export default router;
