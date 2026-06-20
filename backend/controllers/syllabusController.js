const Syllabus =
require("../models/Syllabus");

exports.createSyllabus =
async(req,res)=>{

 const syllabus =
 await Syllabus.create(req.body);

 res.json(syllabus);

};

exports.getSyllabus =
async(req,res)=>{

 const data =
 await Syllabus.find();

 res.json(data);

};