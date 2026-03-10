import { MagicLinkEmail } from "@/emails/magic-link-email";
import { EmailConfig } from "next-auth/providers/email";
import { Resend } from "resend";

import { env } from "@/env.mjs";
import { siteConfig } from "@/config/site";

import { createUser, getUserByEmail } from "./user";

export const resend = new Resend(env.RESEND_API_KEY);

export const sendVerificationRequest: EmailConfig["sendVerificationRequest"] = async ({ identifier, url, provider }) => {
    console.log("sendVerificationRequest called with identifier:", identifier, url, provider);
    const user = await getUserByEmail(identifier);
    // const createNewUser = await createUser(identifier, identifier.split("@")[0]);
    // if (!user || !user.name) return;

    const userVerified = user?.emailVerified ? true : false;
    const authSubject = userVerified
      ? `Sign-in link for ${siteConfig.name}`
      : "Activate your account";

    try {
      const { data, error } = await resend.emails.send({
        from: provider.from,
        to:
          process.env.NODE_ENV === "development"
            ? "muhammadyustanzah@gmail.com"
            : identifier,
        subject: authSubject,
        react: MagicLinkEmail({
          firstName: user?.name as string || identifier.split("@")[0],
          actionUrl: url,
          mailType: userVerified ? "login" : "register",
          siteName: siteConfig.name,
        }),
        headers: {
          "X-Entity-Ref-ID": new Date().getTime() + "",
        },
      });

      if (error || !data) {
        throw new Error(error?.message);
      }

      console.log(data)
    } catch (error) {
      throw new Error("Failed to send verification email.");
    }
  };
