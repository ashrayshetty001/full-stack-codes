const express=require("express");
const app=express();

let port=3000;

app.listen(port,()=>{
    console.log("listening on port 3000");
})

app.use((req,res)=>{
    console.log("request received");
    res.send("this is a basic response");
})

app.get("*",(req,res)=>{//post
    res.send("this path does not exist");
})

//nodemon
app.get("/:username",(req,res)=>{//path parameters
    console.log(req.params);
})
app.get("/search",(req,res)=>{
    console.log(req.query);
})

//EJS  -embedded javascript template
app.set("view engine","ejs");
app.get("/",(req,res)=>{
    res.render("home.ejs",{names});
})

//path
const path=require("path");
app.set("views",path.join(__dirname,"/views"));

//interpolation syntax



app.use(express.urlencoded({extended:true}));
app.use(express.json());