const express  = require('express');
const router = express.Router();
const Todo =  require('../models/Todo');

router.get('/', async (req , res) => {
    try{
const todos = await Todo.find().sort({createdAt : -1});
res.json(todos);
    }catch(err) {
        res.status(500).json({message : 'server error'})
    }
});


router.post('/' , async (req , res) => {
    try {
  const todo = new Todo({
     text : req.body.text
  })
  const savedTodo = await todo.save();
  res.status(201).json(savedTodo);
    }
    catch(err) {
        res.status(400).json({message : 'server error'})
    }
}) 

router.put('/:id' , async (req , res) => {
 try {
const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new : true}
)
res.json(todo);
 }
 catch (err){
res.status(400).json({message : 'server error'})
 }
});

router.delete('/:id' , async (req , res) => {
    try{
   await Todo.findByIdAndDelete(req.params.id);
   res.json({message : 'Todo deleted'})
    }catch(err){
        res.status(400).json({message : 'server error'})
    }
})

module.exports = router;