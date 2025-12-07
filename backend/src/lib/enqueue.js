import aiQueue from "./queue.js";

export async function enqueueProcessing({ itemId= '', body='', itemType = 'rfp', sendEmail = false, priority = "normal", to = '' }) {
  const prioMap = { high: 1, normal: 5, low: 10 };

  await aiQueue.add(
    "ai-processing",
    { to, itemId, body, sendEmail, itemType },
    {
      attempts: 3,
      backoff: { type: "exponential", delay: 2000 },
      priority: prioMap[priority] ?? 5,
      removeOnComplete: true,
      removeOnFail: false,
    }
  );

  console.log(`Enqueued Processing for ${itemId} of type ${itemType}`);
}
