import nodemailer from "nodemailer";
import { env } from "../config/env.js";

function canSendMail(): boolean {
  return Boolean(env.mail.host && env.mail.user && env.mail.pass && env.mail.fromEmail);
}

export function isMailConfigured(): boolean {
  return canSendMail();
}

export async function sendPasswordResetOtpEmail(input: { toEmail: string; otp: string }): Promise<void> {
  if (!canSendMail()) return;

  const transporter = nodemailer.createTransport({
    host: env.mail.host,
    port: env.mail.port,
    secure: env.mail.secure,
    auth: {
      user: env.mail.user,
      pass: env.mail.pass,
    },
  });

  await transporter.sendMail({
    from: `"${env.mail.fromName}" <${env.mail.fromEmail}>`,
    to: input.toEmail,
    subject: "Trade Fair Wala password reset OTP",
    text: `Your password reset OTP is ${input.otp}. It will expire in 10 minutes.`,
    html: `<p>Your password reset OTP is <b>${input.otp}</b>.</p><p>This code expires in 10 minutes.</p>`,
  });
}

