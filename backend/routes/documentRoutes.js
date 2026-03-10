const express = require("express");
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const Document = require("../models/Document");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/upload", auth, upload.single("pdf"), async (req, res) => {

  const doc = new Document({
    userId: req.user.id,
    filePath: req.file.path
  });

  await doc.save();

  res.json({ message: "File uploaded" });
});

router.get("/", auth, async (req, res) => {
  const docs = await Document.find({ userId: req.user.id });
  res.json(docs);
});

module.exports = router;