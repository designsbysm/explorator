import { createEnv } from "@t3-oss/env-nextjs";
// import { z } from "zod";

export const env = createEnv({
	client: {
		// NEXT_PUBLIC_RECAPTCHA_SITE_KEY: z.string(),
	},
	experimental__runtimeEnv: {
		// NEXT_PUBLIC_RECAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
	},
	server: {
		// RECAPTCHA_BYPASS: z.stringbool().default(false),
		// RECAPTCHA_SECRET_KEY: z.string(),
		// SMTP_ALLOW_SEND: z.stringbool().default(false),
		// SMTP_EMAIL: z.email(),
		// SMTP_HOST: z.string().regex(z.regexes.domain),
		// SMTP_PASSWORD: z.string(),
		// SMTP_USERNAME: z.email(),
	},
});
