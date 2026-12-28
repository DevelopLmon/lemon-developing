// This module must only be imported in server components and API routes.
export function onlineEnabled() {
  return process.env.NEXT_PUBLIC_STUDIO_PREVIEW !== "1" &&
    process.env.FINN_OPENAI_ENABLED === "1" &&
    Boolean(process.env.OPENAI_API_KEY?.trim() && process.env.FINN_OPENAI_MODEL?.trim() && process.env.DATABASE_URL);
}
