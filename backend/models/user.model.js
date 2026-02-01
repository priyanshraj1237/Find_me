import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },

    phone: {
      type: String,
      match: [/^[0-9]{10}$/, "Phone number must be 10 digits"],
    },

    age: {
      type: Number,
      min: 0,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    language: {
      type: [String], // array input
      default: [],
    },

    country: {
      type: String,
    },

    experience: {
      type: Number,
      min: 0,
    },

    skills: {
      type: [String], // array input
      default: [],
    },
    role: {
      type: String,
      enum: ["learner", "earner"],
      default: "learner",
    },
  },
  {
    timestamps: true,
  },
);

//hashing password...
userSchema.pre("save", async function (next) {
  console.log(this.email, this.password);
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    console.log(this.email, this.password);
    // next();
  } catch (err) {
    next(err);
  }
});

//compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
