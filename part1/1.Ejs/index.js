const express = require('express');
const path = require("path")

const app = express()

// set view engin
app.set("view engine","ejs")

//set the dir for the views

app.set("views",path.join(__dirname,"views"))

const products = [
    {
        id:1,
        title:"Product 1"
    },
    {
        id:2,
        title:"Product 2"
    },
    {
        id:3,
        title:"Product 3"
    },
    {
        id:4,
        title:"Product 4"
    }
]


app.get('/',(req,res)=>{
    res.render('home',{title:"Home",product:products})
})


app.get('/about',(req,res)=>{
    res.render('about',{title:"About"})
})


const port = 3000

app.listen(port,()=>{
    console.log("server is running");
    
})