import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import User from './models/User.js';
import PrototypeRequest from "./models/PrototypeRequest.js";
import { generateRequestCode } from "./utils/generateRequestCode.js";
import PrototypeTimeline from "./models/PrototypeTimeline.js";
dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  const testCode = await generateRequestCode();
console.log(`Generated request code: ${testCode}`);
console.log(`User model loaded: ${User.modelName}`);
console.log(`Prototype model loaded: ${PrototypeRequest.modelName}`);
console.log(
  `Timeline model loaded: ${PrototypeTimeline.modelName}`
);
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();