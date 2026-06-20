const mongoose = require("mongoose");

const AssignmentSchema =
  new mongoose.Schema(
    {
      title: String,

      description: String,

      dueDate: Date,

      assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      assignedTo: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User"
        }
      ]
    },
    {
      timestamps: true
    }
  );

module.exports = mongoose.model(
  "Assignment",
  AssignmentSchema
);