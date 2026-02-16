import z from "zod";

const envValidator = z.object({
  APP_PORT: z.string().min(4),
});

export const env = envValidator.parse(process.env);
