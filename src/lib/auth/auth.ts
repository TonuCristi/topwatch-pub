import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import dbConnect from "../db";
import type {
  Db as MongoDbType,
  MongoClient as MongoClientType,
} from "mongodb";
import { admin as adminPlugin } from "better-auth/plugins";
import { sendEmail } from "../actions/email/sendEmail";
import { ac, admin, editor } from "./permissions";

const mongooseInstance = await dbConnect();
const connection = mongooseInstance.connection;

await connection.asPromise();

const client = connection.getClient() as unknown as MongoClientType;
const db = connection.db as unknown as MongoDbType;

if (!db) {
  throw new Error("Database connection failed");
}

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_BASE_URL,
  database: mongodbAdapter(db, {
    client,
  }),
  plugins: [
    adminPlugin({
      ac,
      roles: {
        admin,
        editor,
      },
    }),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    sendResetPassword: async ({ user, url, token }, request) => {
      void sendEmail(
        user.email,
        "Reset your password",
        `Click the link to reset your password: ${url}`,
      );
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.AUTH_GOOGLE_ID as string,
      clientSecret: process.env.AUTH_GOOGLE_SECRET as string,
      accessType: "offline",
      prompt: "select_account consent",
    },
    facebook: {
      clientId: process.env.AUTH_FACEBOOK_ID as string,
      clientSecret: process.env.AUTH_FACEBOOK_SECRET as string,
    },
  },
});
