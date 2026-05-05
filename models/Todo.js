const mangoose = require('mongoose');
const todoSchema = new mangoose.Schema({
    text : {
        type : String,
         required : true , 
         trim : true 
    },
    completed :{
        type : Boolean,
        default : false
    },
    createdAt : {
        type : Date,
        default : Date.now
    }
});

module.exports = mangoose.model('Todo', todoSchema);