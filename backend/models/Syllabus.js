const mongoose = require("mongoose");

const SyllabusSchema =
  new mongoose.Schema(
    {
      title: String,

      description: String,

      pdfUrl: String
    },
    {
      timestamps: true
    }
  );

module.exports = mongoose.model(
    "Syllabus",
    SyllabusSchema
);