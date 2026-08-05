export type EmailPayload = {
  to: string;
  subject: string;
  text: string;
};

export interface EmailProvider {
  send(payload: EmailPayload): Promise<void>;
}

/**
 * Placeholder email provider for local/dev.
 * Swap this implementation with Resend/SES/Nodemailer later.
 */
const devProvider: EmailProvider = {
  async send() {
    // Intentionally no-op. Replace with a real provider when deploying.
    return;
  },
};

/**
 * Sends email using the configured provider abstraction.
 */
export async function sendEmail(payload: EmailPayload): Promise<void> {
  // Future: select provider by env vars.
  await devProvider.send(payload);
}

