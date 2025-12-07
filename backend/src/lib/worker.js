import { Worker } from "bullmq";
import { redisQueueClient } from "../config/redis.js";
import { sendRfpEmail } from "../services/emailService.js";
import { AIClient } from "../services/aiClient.js";
import { updateRfp, updateProposal } from "../services/updateServices.js";
import { connectDB } from "../config/database.js";
await connectDB();
const aiWorker = new Worker(
  "ai-processing",
  async (job) => {
    const { to, itemId, body, sendEmail, itemType } = job.data;

    try {
      if (sendEmail) {
        if(!to?.trim()){
          throw new Error("Email is required");
        }
        await sendRfpEmail(to, body);
        console.info(`Email sent to ${to}`);
        return true;
      }

      if(!itemId){
        throw new Error("Item Id is required");
      }
      let structured;

      switch (itemType) {
        case "rfp":
          structured = await AIClient.parseRfp(body);

          await updateRfp(itemId, {
            ...structured,
            aiStatus: "completed"
          });

          console.info(`RFP ${itemId} AI parsing done.`);
          break;

        case "proposal":
          structured = await AIClient.parseProposal(body);

          await updateProposal(itemId, {
            ...structured,
            aiStatus: "completed"
          });

          console.info(`Proposal ${itemId} AI parsing done.`);
          break;

        default:
          throw new Error(`Unknown itemType: ${itemType}`);
      }

    } catch (error) {
      if (sendEmail) {
        console.error(`Failed to send email to ${to}`)
      } else {
        console.error(`AI processing failed for ${itemType} ${itemId}: ${error.message}`);

        const fallback = { aiStatus: "failed", aiError: error.message };

        if (itemType === "rfp") {
          await updateRfp(itemId, fallback);
        } else if (itemType === "proposal") {
          await updateProposal(itemId, fallback);
        }
      }

      throw error; // let BullMQ handle retries
    }
  },
  {
    connection: redisQueueClient,
    attempts: 3,
    backoff: { type: "exponential", delay: 5000 },
  }
);

aiWorker.on("failed", (job, err) => {
  logger.error(`Job ${job.id} failed permanently: ${err.message}`);
});

export default aiWorker;
