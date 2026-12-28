"use client";

import emailjs from "@emailjs/browser";
import { emailJsConfig, emailJsParams } from "@/lib/emailJs";
import type { InquiryFields } from "@/lib/inquiry";

export async function sendBrowserMail(fields: InquiryFields) {
  const config = emailJsConfig();
  if (!config) throw new Error("EmailJS ist unvollständig eingerichtet.");
  const { service, template, publicKey } = config;
  await emailjs.send(service, template, emailJsParams(fields), publicKey);
}
