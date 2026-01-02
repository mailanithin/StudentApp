const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require('path')
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname,"./client/build")))

app.listen(7777,()=>{
   console.log("this port is listening to 7777");
})

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const student = mongoose.model("Student", studentSchema);

app.get("/students", async (req, res) => {
    console.log(req.body);
  let arr = await student.find();
  res.json(arr);
});

app.post("/students", async (req, res) => {
  let s = new student({
    name:req.body.name,
    age:req.body.age,
  });
  console.log(req.body)
  await s.save();
  res.json(s);
});

app.delete("/students/:id", async (req, res) => {
  await student.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

let connectedToMDB = async ()=>{
     try {
     await mongoose.connect("mongodb+srv://Nithin_75:nithin_75@batch250203.bljaajo.mongodb.net/?appName=Batch250203")
     console.log("connected to mangodb")
   } catch (error) {
    console.log("unable to connected to mangodb")
   }
}
connectedToMDB();
