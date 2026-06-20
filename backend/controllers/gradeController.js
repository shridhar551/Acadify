const Grade =
require("../models/Grade");

exports.createGrade =
async(req,res)=>{

 const grade =
 await Grade.create(
 req.body
 );

 res.json(grade);

};

exports.getGrades =
async(req,res)=>{

 const grades =
 await Grade.find()
 .populate("student");

 res.json(grades);

};