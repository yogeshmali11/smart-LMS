import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected succesfully");
    }catch(err){
        console.error(err.message);
    }
}

export default connectDB;