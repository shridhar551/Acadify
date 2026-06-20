const mongoose = require("mongoose");

const SubmissionSchema =
  new mongoose.Schema(
    {
      assignmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Assignment"
      },

      studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      fileUrl: String,

      grade: Number,

      feedback: String,

      status: {
        type: String,
        default: "Pending"
      }
    },
    {
      timestamps: true
    }
  );

module.exports = mongoose.model(
  "Submission",
  SubmissionSchema
);