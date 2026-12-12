import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGO_URI;

if (!MONGODB_URI) {
    throw new Error(
        'Please define the MONGO_URI environment variable inside .env',
    );
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}



async function dbConnect() {
    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {
        const opts = {
            serverSelectionTimeoutMS: 8000,
        };
        cached.promise = mongoose.connect(MONGODB_URI, opts).then(mongoose => {
            console.log('Db connected');
            return mongoose;
        });
    }
    try {
        cached.conn = await cached.promise;
        return {
            success: true,
            message: "Connection successfully",
            status: 200
        };
    } catch (e) {
        cached.promise = null;
        console.error("Db connection error", e);
        throw new Error("Database connection failed");
    }
}
export default dbConnect;
