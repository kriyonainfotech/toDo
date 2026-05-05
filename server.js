const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
const path = require('path');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/todos', require('./routes/todos'));

 
mongoose.connect(
  "mongodb://astha:astha@ac-brnc8lq-shard-00-00.oidhspd.mongodb.net:27017,ac-brnc8lq-shard-00-01.oidhspd.mongodb.net:27017,ac-brnc8lq-shard-00-02.oidhspd.mongodb.net:27017/toDoApp?ssl=true&authSource=admin"
).then(() => {
    console.log("MongoDb Connected!");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch(err => console.error('MongoDB connection error:', err)); 