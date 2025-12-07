import "dotenv/config";
export const {
    REDIS_URL,
    PORT,
    MONGO_URI,
    GEMINI_API_KEY,
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    EMAIL_USER,
    EMAIL_PASS,
    FROM_EMAIL
} = process.env;