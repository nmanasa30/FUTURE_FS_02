const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  status: String,
  notes: String
});

const Lead = mongoose.model("Lead", leadSchema);

app.get("/leads", async(req,res)=>{
  const leads = await Lead.find();
  res.json(leads);
});

app.post("/leads", async(req,res)=>{
  const newLead = new Lead(req.body);
  await newLead.save();
  res.json(newLead);
});

app.delete("/leads/:id", async(req,res)=>{
  await Lead.findByIdAndDelete(req.params.id);
  res.json({message:"Lead Deleted"});
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});