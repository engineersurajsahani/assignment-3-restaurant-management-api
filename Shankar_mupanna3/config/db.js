const mongoose = require('mongoose');

mongoose.connect(
"mongodb+srv://2025shankarm_db_user:2R300Y7cBD0WDAAY@cluster0.cacolx4.mongodb.net/?appName=Cluster0"
)

const db = mongoose.connection;

db.on("connected",()=>{
    console.log("MongoDB connected successfully");      
});

db.on("disconnected", ()=>{
    console.log("MongoDB disconnected");    
    
}); 

db.on("error", (err)=>{
    console.log("MongoDB connection error: ", err);
});

module.exports = db;