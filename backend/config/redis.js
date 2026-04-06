import { createClient } from "redis";

const redisclient = createClient({
  username: "default",
  password: process.env.REDIS_PASS,
  socket: {
    host: "redis-16536.c212.ap-south-1-1.ec2.cloud.redislabs.com",
    port: 16536,
  },
});

redisclient.on("error", (err) => {
  // Log the connection error gracefully without crashing the server
  console.error("Redis Client Error:", err.message);

  // This is where you might log more details about ECONNRESET:
  if (err.code === "ECONNRESET") {
    console.warn(
      "Redis connection reset. Client is attempting automatic reconnection...",
    );
  }
});

redisclient.on("connect", () => {
  console.log("Redis client connected successfully.");
});

redisclient.on("reconnecting", () => {
  console.log("Redis client reconnecting...");
});

export default redisclient;
