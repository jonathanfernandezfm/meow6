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
    async session({ session, token }) {
      session = Object.assign({}, session, { accessToken: token.accessToken });
      return session
    },
    async jwt({ token, account, profile }) {
      if (account) {
        token = Object.assign({}, token, { accessToken: account.access_token });
      }
      return token
    }
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };