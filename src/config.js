const mongoose = require("mongoose");
const connect = mongoose.connect("mongodb+srv://rushikeshchincholkar33:fGS74ujkkrybAW26@cluster0.kjzttsq.mongodb.net/");

//check database connected or not
connect.then(() => {
    console.log("Database connected Successfully");
})
.catch(() => {
    console.log("Database cannot be connected");
});

//Create a schema 
const LoginSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

//collection Part 
const collection = new mongoose.model("users", LoginSchema);

module.exports = collection;