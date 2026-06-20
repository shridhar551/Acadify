const mongoose =
require("mongoose");

const GradeSchema =
new mongoose.Schema({

 student:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },

 assignment:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Assignment"
 },

 marks:Number,

 feedback:String

});

module.exports =
mongoose.model(
 "Grade",
 GradeSchema
);