import mongoose from "mongoose";

const MONGOdb_URI = process.env.MONGOdb_URI as string;

if(!MONGOdb_URI){
    throw new Error("MongoDB URI is not defined in environment variables.");
}

type ConnectionObject={
    isConnected?:number
}

const existingConnection:ConnectionObject = {}

async  function connectToDB():Promise<void>{
    if(existingConnection.isConnected){
        console.log("Already connected to MongoDB");
        return;
    }

    try{
        const db=await mongoose.connect(MONGOdb_URI);

        existingConnection.isConnected=db.connections[0].readyState;
        console.log("Connected to MongoDB");
    }catch(error){
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
}

export default connectToDB;
