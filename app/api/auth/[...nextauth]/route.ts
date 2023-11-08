import NextAuth from 'next-auth';
import type { NextAuthOptions } from 'next-auth';
import DiscordProvider from "next-auth/providers/discord";

const scopes = [
  "identify",
  "guilds",
].join(" ");

export const authOptions: NextAuthOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
      authorization: { params: { scope: scopes } }
    }),
  ],
  callbacks: {
    async session({ session, token, user }) {
      session = Object.assign({}, session, { accessToken: token.accessToken });
      return session
    }
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };