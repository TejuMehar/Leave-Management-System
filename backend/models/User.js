const mongoose =require('mongoose');


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role:{
        type: String,
        enum: ['employee','manager','admin'],
        default: 'employee',
        
    },
    department: {
        type: String,
        required: true,
        enum: ['HR', 'IT', 'Sales', 'Finance'],
        default: 'IT'
    }
}, {timestamps: true})

const User = mongoose.model('User',userSchema);

module.exports = User;