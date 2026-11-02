import mongoose from "mongoose";

interface MongooseCache {
    conn: typeof mongoose | null,
    promise: Promise<typeof mongoose> | null
}

//global var to save the connection in global var to use it and avoid duplicates
//global is object in node like window in js
declare global {
    var mongooseCache: MongooseCache
}

//global function to connect to db before performing any operation
export async function ConnectDB() {
    // read/init cache lazily inside the function — safe in all Next.js runtimes
    const cached: MongooseCache = global.mongooseCache ?? (global.mongooseCache = { conn: null, promise: null })

    if (cached.conn) return cached.conn

    const MONGO_URI = process.env.MONGODB_URI
    if (!MONGO_URI) {
        throw new Error("Please define MONGODB_URI in .env.local");
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGO_URI).then(m => m)
    }
    cached.conn = await cached.promise
    return cached.conn
}
