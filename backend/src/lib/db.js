import mongoose from "mongoose";

const connectDB = async () => { 
    try {
        const conn = await mongoose.connect(process.env.MONGO_DB_URI);
        console.log("Mongo DB Connected")
    } catch (error) {
        console.log(error)
    }
}

export default connectDB