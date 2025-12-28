const express = require('express');
const app = express();
app.use(express.json());
const cors = require('cors');

app.use(express.urlencoded({ extended: true }));
const dotenv = require("dotenv").config();
const PORT = process.env.PORT || 5000;
const connectDb = require('./config/connectiondb');
connectDb();
app.use(cors());
app.use('/recipe', require('./routes/recipe'))
app.use('/', require('./routes/user'))

app.listen(PORT,(err)=>{
    console.log(`Server on port ${PORT}`);
})
