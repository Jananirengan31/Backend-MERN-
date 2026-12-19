import mongoose from "mongoose"

const connect = async () => {

    try {
        
        const connecting = await mongoose.connect()

        console.log(`DB connected on ${connecting.connection.host}`);
        
        

    } catch (error) {
        console.log(error);
        process.exit(1)
        
    }
    
}