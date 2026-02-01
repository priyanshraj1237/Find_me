import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const generatingtoken = (userId) => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  return accessToken;
};

const setCookies = async (res, accessToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true, // prevent XSS attacks, cross site scripting attack
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", // prevents CSRF attack, cross-site request forgery attack
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7days
  });
};

const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);
    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter all details",
      });
    }
    //check user in database
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(409).json({
        success: false,
        message: "User already registered",
      });
    }
    const user = await User.create({ email, password });

    //authenticate....
    const accessToken = generatingtoken(user._id);
    setCookies(res, accessToken);
    res.status(201).json({
      success: true,
      message: `${user.email} registered successfully!`,
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    console.log("Error in signup controller", err.message);
    res.status(500).json({
      success: false,
      message: "Error in signup controller",
      error: err.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email ,password)
    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter all details",
      });
    }
    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      const accesstoken = generatingtoken(user._id);
      setCookies(res, accesstoken);
      res.status(200).json({
        success: true,
        message: "Login Successfull",
        data: {
          id: user._id,
          email: user.email,
          role: user.role,
        },
        accesstoken: accesstoken,
      });
    } else {
      res.status(400).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    console.log("Error in login controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

//logout the user....
const logout = async (req, res) => {
  try {
    const accessToken = req.cookies.accessToken;
    if (accessToken) {
      const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
    }
    res.clearCookie("accessToken");
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export default {
  signup,
  login,
  logout,
};
