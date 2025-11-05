import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add your Mongo URI to .env.local");
}

const options = {
  maxPoolSize: 10, // Reuse connections for better performance
  minPoolSize: 2,
};

let client;
let clientPromise;

console.log("MONGODB_URI:", uri);

if (process.env.NODE_ENV === "development") {
  // In development, use a global variable to preserve the connection
  // across hot reloads
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production, create a new client with connection pooling
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;
