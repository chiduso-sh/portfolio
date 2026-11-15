import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { serverEnv } from "./env";

// Only the site owner's GitHub account can sign in, so any session is an admin session.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  callbacks: {
    signIn: ({ profile }) => String(profile?.id) === serverEnv().ADMIN_GITHUB_ID,
  },
});
