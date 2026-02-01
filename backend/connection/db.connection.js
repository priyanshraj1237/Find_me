import mongoose from "mongoose"

const ConnectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Mongodb connect successfully...!")
    } catch (err) {
        console.error("MongoDB connection failure",err.message)
        process.exit(1)
    }
}

export default ConnectDB;

