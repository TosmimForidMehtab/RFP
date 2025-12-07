import Redis from "ioredis";
import { URL } from "node:url";
import { REDIS_URL } from "./env.js";

const queueRedisUrl = new URL(REDIS_URL);

const redisQueueClient = new Redis({
    username: queueRedisUrl.username || "",
    host: queueRedisUrl.hostname || "127.0.0.1",
    password: queueRedisUrl.password || "",
    port: queueRedisUrl.port || 6379,
    tls: queueRedisUrl.protocol === "rediss:",
    maxRetriesPerRequest: null,
});

redisQueueClient.on("connect", () => {
    console.info("Connected to Redis Queue");
});

redisQueueClient.on("error", (error) => {
    console.error("Redis Queue connection error:", error);
});

export { redisQueueClient };
