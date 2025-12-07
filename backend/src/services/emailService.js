import nodemailer from 'nodemailer';
import { buildRfpEmailTemplate } from '../utils/templates.js';
import { EMAIL_PASS, EMAIL_USER, SMTP_HOST, SMTP_PORT, SMTP_SECURE } from '../config/env.js';

const getTransporter = () => {
  return nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS
    }
  });
};

export const sendRfpEmail = async (vendorEmail, content) => {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: EMAIL_USER,
    to: vendorEmail,
    subject: 'New RFP Request',
    html: buildRfpEmailTemplate(content)
  });
};