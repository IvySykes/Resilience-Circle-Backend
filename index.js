import express, { urlencoded, Router as _Router, json } from "express"; 
import { connect, Schema, model } from 'mongoose';
const url = "mongodb+srv://user10:user123@cluster0.p0p7v.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
import cors from 'cors';
async function main() {
    try{
        await connect(url);
        console.log("Connected !!")
    }
    catch (err){
        console.log(err); 
    }
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
  }
const myapp = express(); 
main()
myapp.use(urlencoded({ extended: true }));
myapp.use(cors());
const Router =  _Router() 
myapp.use(json());
myapp.use('/',Router); 

const schema1 = new Schema({
   username :  { type: String, required: true }, 
   email : {type: String, required: true}, 
   password: {type:String, required: true},
  });
const classofschema2 = model('classofschema2', schema1);
Router.post('/submit',async (req,res)=>{
    const { username, email, password } = req.body;
    console.log(req.body)
    const dataofuser = new classofschema2({username, email, password});
    await dataofuser.save();
    res.json({message: "User Created"});
})
Router.get('/Profile/Posts', async (req, res) => {
  try {
    const { email } = req.query;
    console.log(email);
    const user = await classofschema2.findOne({ email });

    if (user) {
      res.json({
        username: user.username,
        email: user.email, // ✅ include this
      });
      console.log(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ message: "Error retrieving user", error: err });
  }
});
const PORT = process.env.PORT || 3000;
myapp.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`);
});

// myapp.listen(3000,()=> console.log("Server Running"))