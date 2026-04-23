const express=require("express");
const app=express();
app.get('/students',(req,res)=>{
    res.send(" A get request was made on stdudents");
})
app.post('/students',(req,res)=>{
    res.send(" A post request was made on stdudents");
})
app.patch('/students',(req,res)=>{
    res.send(" A patch request was made on stdudents");
})
app.put('/students',(req,res)=>{
    res.send(" A put request was made on stdudents");
})

app.listen(3000,()=>{
    console.log("Server running on port 3000");
})
