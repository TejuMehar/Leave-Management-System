const express = require('express');
const dotenv = require('dotenv');
const nodemon = require('nodemon');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const connectDB = require('./config/database.js');
const jwt = require('jsonwebtoken');
const User = require('./models/User.js');
const router = require('./routes/authRoute.js');

dotenv.config();

const app =express();

const PORT = process.env.PORT || 3000;

connectDB();

//middldeware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: false}));

app.use('/api/auth', router);
app.get('/', (req, res) => res.send('Leave Management Auth Module'));

app.listen(PORT, ()=>{
    console.log(`Server is Listening on port ${PORT}`);
})