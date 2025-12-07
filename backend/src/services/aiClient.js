import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "../config/env.js";

const MODEL = "gemini-2.5-flash";
const client = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = client.getGenerativeModel({ model: MODEL });

const formatRfpOutput = `
Respond ONLY with valid JSON. NO markdown. NO extra text.
{
  "title": string,
  "description": string,
  "totalBudget": number,
  "deliveryTimeline": string,
  "paymentTerms": string,
  "warranty": string,
  "requirements": [
    { "item": string, "quantity": number, "specs": string }
  ]
}
`;

const formatProposalOutput = `
Respond ONLY with valid JSON. NO markdown. NO extra text.
{
  "price": number,
  "deliveryTimeline": string,
  "paymentTerms": string,
  "warranty": string,
  "rawResponse": string,
  "score": number
}
`;

function extractJson(text) {
  return text
    ?.replace(/```json/i, "")
    ?.replace(/```/g, "")
    ?.trim();
}

export const AIClient = {
  async parseRfp(text) {
    try {
      const prompt = `
Extract procurement RFP details and fill the structured JSON.

Text:
"""${text}"""

${formatRfpOutput}
`;
      const result = await model.generateContent(prompt);
      const cleaned = extractJson(result.response.text());
      return JSON.parse(cleaned);
    } catch (err) {
      console.error("parseRfp AI Error:", err);
      throw new Error("Failed to parse RFP response");
    }
  },

  async parseProposal(text) {
    try {
      const prompt = `
Extract proposal details and give competitiveness score (1-10).

Vendor Proposal:
"""${text}"""

${formatProposalOutput}
`;
      const result = await model.generateContent(prompt);
      const cleaned = extractJson(result.response.text());
      return JSON.parse(cleaned);
    } catch (err) {
      console.error("parseProposal AI Error:", err);
      throw new Error("Failed to parse Proposal response");
    }
  }
};
