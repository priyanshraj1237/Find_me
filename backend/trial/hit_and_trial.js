import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const gettinng_user_id_from_jwt_token = async (req, res) => {
  try {
    console.log("fronted req hit here");
    const accessToken = req.cookies.accessToken;
    const decode = jwt.verify(accessToken, process.env.JWT_SECRET);
    const user = await User.findById(decode.userId).select("-password");

    //if user not exsist...
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      data: user,
    });
  } catch (error) {
    console.error("server error", error);
  }
};

const getting_user_data = async (req, res) => {
  try {
    // 1️⃣ Get token from cookies
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      return res.status(401).json({
        success: false,
        message: "Access token missing",
      });
    }

    // 2️⃣ Verify token
    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);

    // 3️⃣ Extract fields from body
    const {
      name,
      phone,
      country,
      experience,
      gender,
      age,
      role,
      skills,
      language,
      profilePic,
    } = req.body;

    // 4️⃣ Update user in DB
    const user = await User.findByIdAndUpdate(
      decoded.userId,
      {
        name,
        phone,
        country,
        experience,
        gender,
        age,
        role,
        skills,
        language,
        profilePic,
      },
      {
        new: true, // return updated document
        runValidators: true, // apply schema validation
      },
    ).select("-password");

    // 5️⃣ If user not found
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 6️⃣ Success response
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Profile update failed",
      error: err.message,
    });
  }
};

export default {
  gettinng_user_id_from_jwt_token,
  getting_user_data,
};
