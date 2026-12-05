import dotenv from "dotenv";
dotenv.config();

if(!process.env.MONGO_URI) {
  throw new Error("Missing MONGO_URI variables");
}

if(!process.env.JWT_SECRET) {
  throw new Error("Missing JWT_SECRET variables");
}

if(!process.env.GOOGLE_CLIENT_ID) {
  throw new Error("Missing GOOGLE_CLIENT_ID variables");
}

if(!process.env.GOOGLE_CLIENT_SECRET) {
  throw new Error("Missing GOOGLE_CLIENT_SECRET variables");
}

if(!process.env.IMAGEKIT_API_KEY) {
  throw new Error("Missing IMAGEKIT_API_KEY variables");
}



export const config = {
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  NODE_ENV: process.env.NODE_ENV || "development",
  IMAGEKIT_API_KEY: process.env.IMAGEKIT_API_KEY
};