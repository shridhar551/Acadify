const Todo =
require("../models/Todo");

exports.createTodo =
async(req,res)=>{

 const todo =
 await Todo.create({
 studentId:req.user.id,
 task:req.body.task
 });

 res.json(todo);

};

exports.getTodos =
async(req,res)=>{

 const todos =
 await Todo.find({
 studentId:req.user.id
 });

 res.json(todos);

};