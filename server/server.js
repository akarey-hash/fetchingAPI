const express = require('express');
const app = express();
const cors = require('cors')
app.use(cors())

app.get("/api",(req,res) =>{
    res.json({"user":["userONE","userTWO","userTHREE","userFOUR"]})
})
app.listen(5000,()=>{
    console.log("server started on port 5000");
})