import { Queue } from "bullmq";
import { redisQueueClient } from "../config/redis.js";

const aiProcessingQueue = new Queue("ai-processing", {
    connection: redisQueueClient,
});

export default aiProcessingQueue;
