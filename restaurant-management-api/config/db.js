const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://atharvaadalvi2007_db_user:Aad6122@cluster0.e9su9zj.mongodb.net/?appName=Cluster0')
const db = mongoose.connection;
db.on("connected",()=>{
    console.log("MongoDB connected successfully");
});
db.on("disconnected",()=>{
    console.log("MongoDB disconnected");
});
db.on("error",(err)=>{
    console.log("MongoDB connection error:", err);
});
module.exports = db;
