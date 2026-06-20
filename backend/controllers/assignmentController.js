const Assignment =
require("../models/Assignment");

exports.createAssignment =
async (req,res)=>{

 try{

 const assignment =
 await Assignment.create(req.body);

 res.status(201).json(assignment);

 }catch(error){

 res.status(500).json({
 message:error.message
 });

 }

};

exports.getAssignments =
async(req,res)=>{

 const assignments =
 await Assignment.find()
 .populate("assignedBy");

 res.json(assignments);

};