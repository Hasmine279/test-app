import mongoose from "mongoose"

const connectDB = async() => {
    try{
        await mongoose.connect("mongodb+srv://yuuta614_db_user:5Nkr8l1ONMNsrMjY@cluster0.mjrafuy.mongodb.net/nextAppDataBase?appName=Cluster0")
        console.log("Success:Connected to MongoDB")
    }catch{
        console.log("Failure:Unconnected to MongoDB")
        throw new Error()
    }
}

export default connectDB