# Europa

A full stack social media app built with Next.js, TypeScript, Prisma and PostgreSQL.

**Live demo:** https://europa-0067.vercel.app/

> Live with real users. Post something and see it show up on the feed.

## Features

- Sign up and sign in with Clerk authentication
- Create posts with text and images
- Like and comment on posts
- Public feed showing the latest posts
- User profile pages at `/profile/[username]`
- Light and dark theme toggle
- Responsive layout with a sidebar

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| Authentication | Clerk |
| UI | Tailwind CSS, shadcn/ui, next-themes |
| Database | PostgreSQL on Neon |
| ORM | Prisma 7 with the `@prisma/adapter-pg` driver adapter |
| Image uploads | UploadThing |
| Data mutations | Next.js Server Actions |
| Hosting | Vercel |

## Project structure

```
actions/      server actions (posts, profiles, likes, comments)
app/          routes and pages
components/   UI components
lib/          shared helpers (db client, utilities)
prisma/       schema and migrations
public/       static assets
proxy.ts      request proxy / route protection
```

## Run it locally

```bash
git clone https://github.com/theemperorpratik-png/europa.git
cd europa
npm install
```

Create a `.env` file with your own database connection string and the keys for Clerk and the other services abov, then:

```bash
npx prisma migrate dev
npm run dev
```

Open http://localhost:3000.


## Author

Pratik, full stack developer from Nepal.
GitHub: [@theemperorpratik-png](https://github.com/theemperorpratik-png)

## License

MIT
