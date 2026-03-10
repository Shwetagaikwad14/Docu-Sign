const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  filePath: String,
  status: { type: String, default: "Pending" },
  signature: {
    x: Number,
    y: Number,
  }
}, { timestamps: true });

module.exports = mongoose.model("Document", documentSchema);