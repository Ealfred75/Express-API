const express= require('express');
const app = express();
require("dotenv").config();

app.use(express.json());

app.get('/',(req,res)=>{
    res.send("My Week 2 Express API");
});

app.post("/user",(req,res)=>{
    const {name,email} = req.body;
    if(!name || !email){
        return res.status(400).json({error:"Name and email are required"});
    }
    res.json({message:`User ${name} with email ${email} created successfully`});
});

app.get('/users',(req,res)=>{
    const {id} = req.params;
    res.send('user ${id} profile');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});