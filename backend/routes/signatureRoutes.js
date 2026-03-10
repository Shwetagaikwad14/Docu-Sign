const express = require("express");
const auth = require("../middleware/authMiddleware");
const router = express.Router();
const Document = require("../models/Document");
const { PDFDocument } = require("pdf-lib");
const fs = require("fs");

// Save signature coordinates
router.post("/:id", auth, async (req, res) => {
  const { x, y } = req.body;

  const doc = await Document.findById(req.params.id);

  doc.signature = { x, y };
  doc.status = "Signed";

  await doc.save();

  res.json({ message: "Signature position saved" });
});

// Generate Signed PDF
router.get("/generate/:id", auth, async (req, res) => {
  const doc = await Document.findById(req.params.id);

  const existingPdf = await PDFDocument.load(
    fs.readFileSync(doc.filePath)
  );

  const page = existingPdf.getPages()[0];

  page.drawText("Shweta Signature", {
    x: doc.signature.x,
    y: page.getHeight() - doc.signature.y,
    size: 20,
  });

  const pdfBytes = await existingPdf.save();

  const signedPath = "uploads/signed-" + Date.now() + ".pdf";

  fs.writeFileSync(signedPath, pdfBytes);

  res.download(signedPath);
});

module.exports = router;