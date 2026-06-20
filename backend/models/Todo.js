const mongoose = require("mongoose");

const TodoSchema =
  new mongoose.Schema(
    {
      studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      task: String,

      completed: {
        type: Boolean,
        default: false
      }
    },
    {
      timestamps: true
    }
  );

module.exports = mongoose.model(
  "Todo",
  TodoSchema
);