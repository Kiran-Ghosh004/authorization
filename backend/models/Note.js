import mongoose from "mongoose";
const noteSchema = new mongoose.Schema({
  text: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});
export default mongoose.model("Note", noteSchema);
