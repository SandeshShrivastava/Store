const mongoose = require ("mongoose");
const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB Connect OK")
    }catch(err){
        console.error("MongoDb Connaction Faild",err)
        process.exit(1)
    }
}


module.exports =connectDB