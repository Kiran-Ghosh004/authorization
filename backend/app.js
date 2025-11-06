import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import User from "./models/User.js";
import Note from "./models/Note.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",  // React port
  credentials: true
}));

await mongoose.connect("mongodb://localhost:27017/userNotesDB");

// middleware
function requireAuth(req, res, next) {
  const userId = req.cookies.userId;
  if (!userId) return res.status(401).send("Unauthorized");
  req.userId = userId;
  next();
}

// login route (email only)
app.post("/login", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).send("Email required");
  let user = await User.findOne({ email });
  if (!user) user = await User.create({ email });

  res.cookie("userId", user._id, { httpOnly: true });
  res.json({ message: "Logged in", userId: user._id, email: user.email });
});

// logout
app.post("/logout", (req, res) => {
  res.clearCookie("userId");
  res.json({ message: "Logged out" });
});

// create note
app.post("/notes", requireAuth, async (req, res) => {
  const note = await Note.create({ text: req.body.text, owner: req.userId });
  res.json(note);
});

// get user’s notes
app.get("/notes", requireAuth, async (req, res) => {
  const notes = await Note.find({ owner: req.userId });
  res.json(notes);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
