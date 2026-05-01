import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI as string
if (!MONGO_URI) {
    throw new Error("Please define MONGODB_URI in .env");
}

interface MongooseCache {
    conn: typeof mongoose | null,
    promise: Promise<typeof mongoose> | null
}

//global var to save the connection in global var to use it and avoid duplicates
//global is object in node like window in js
declare global {
    var mongoocache: MongooseCache
}

//if there is global connection get it, if not create new one
const cached: MongooseCache = global.mongoocache || (global.mongoocache = { conn: null, promise: null })

//global function to connect to db before performing any operation
export async function ConnectDB() {
    if (cached.conn) return cached.conn
    if(!cached.promise){
        cached.promise=mongoose.connect(MONGO_URI).then(mongoose=>mongoose)
    }
    cached.conn=await cached.promise
    return cached.conn
}