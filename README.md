# Meow6

![Web application](https://img.shields.io/badge/Web_application-1f6feb?style=flat-square)
![Experiment](https://img.shields.io/badge/Experiment-9a6700?style=flat-square)
![No longer maintained](https://img.shields.io/badge/No_longer_maintained-6e7781?style=flat-square)
![2023](https://img.shields.io/badge/2023-6e7781?style=flat-square)

The start of a web dashboard for managing a Discord moderation bot. Server admins would sign in with Discord and pick one of their servers to configure.

> [!NOTE]
> This project is no longer maintained and was never finished. Only the sign-in, the layout and the navigation were built. The settings pages are empty placeholders.

## What it does

- Signs users in with Discord (OAuth2) and requests their server list.
- Has a server selector with a searchable list and server avatars.
- Has a sidebar grouped into moderation and roles sections, with pages for Premium, Moderation, Ban/Kick, Anti-Spam, Reactions, Auto-Role, Welcome, Giveaway, Games, Quiz and Survey.
- Switches between light and dark themes.

## How it was built

| Layer | Choice |
| --- | --- |
| Framework | Next.js 13 (App Router), React 18, TypeScript |
| Auth | NextAuth 4 with the Discord provider (`identify` and `guilds` scopes) |
| Styling | Tailwind CSS 3, Radix UI, shadcn-style components, `next-themes` |
| Discord | `discord.js` 14 types for the guild list |

Sign-in keeps the Discord access token in the session so the dashboard can call Discord on behalf of the user. The feature pages are each a heading only. The git history covers two days, ending once the navigation was in place.

```
app/            pages, one folder per bot feature
app/api/auth/   NextAuth Discord setup
components/     header, nav bar, server selector
components/ui/  shadcn-style primitives
lib/            class name helper
```

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Sign-in needs a Discord application and two environment variables: `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET`. NextAuth also expects `NEXTAUTH_SECRET` and `NEXTAUTH_URL` outside local development.
