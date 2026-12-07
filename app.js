
const express = require('express');
const pasth = require("path");
const bcrypt = require("bcrypt");
const collection = require("./src/config");
const app = express();

//convert data into json format
app.use(express.json());

app.use(express.urlencoded({ extended: false }));


// use ejs as the view engine
app.set("view engine", "ejs");
//static file
// app.use(express.static("public"));

require("dotenv").config();

// var bodyParser = require("body-parser");
var http = require('http').Server(app);

// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({extended:true}));

const paymentRoute = require('./routes/paymentRoute');



// app.get('/register',function(req,res) {
//     res.sendFile(__dirname+"/register.html");
// });

// app.post('/form-submit',function(req,res) {
//    res.send(req.body);
   
// });

app.get("/",(req,res) => {
    res.render("login");
});

app.get('/logout', async (req,res) => {
    try {
        res.render('login');
    } catch (error) {
        res.status(501).send(error);
    }
})

app.get("/signup",(req,res) => {
    res.render("signup");
});

// Register User
app.post("/signup",async (req,res) => {

    const data = {
        name: req.body.username,
        password: req.body.password
    }

    //check if the user already exists in the database
    const existingUser = await collection.findOne({name: data.name});
    
    if(existingUser) {
        res.send("User already exists. Please choose a different username.");
    }else {
        // hash the password using bcrypt
        const saltRounds = 10; // Number of salt round for bcrypt
        const hashedPassword = await bcrypt.hash(data.password, saltRounds);

        data.password = hashedPassword; //Replace the hash password with original password

        const userdata = await collection.insertMany(data);
        console.log(userdata);
    }
});

//Login user
app.post("/login", async (req, res) => {
    try {
        const check = await collection.findOne({name: req.body.username});
        if(!check) {
            res.send("user name cannot found");
        }
        //compare the hash password from the database with the plain text 
        const isPasswordMatch = await bcrypt.compare(req.body.password, check.password);
        if(isPasswordMatch) {
            res.render("index");
        } else {
            req.send("wrong password");
        }
    }catch {
        res.send("wrong Details");
    }
})

app.listen(5000);

app.use('/',paymentRoute);

http.listen(3000, function(){
    console.log('Server is running');
});