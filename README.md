# Sugar Community

Sugar Community is a premium, full-stack dating platform concept built with Next.js, TypeScript, Tailwind CSS, Express, Prisma, PostgreSQL, JWT, Stripe, Flutterwave, Cloudinary, and Socket.io.

## Features
- Luxury landing page with premium visuals
- Verified member discovery
- Premium pricing and membership experience
- Profile and admin pages
- AI-ready content structure for replies, compatibility, moderation, and profile generation
- Demo profile system clearly marked for launch

## Local development
1. Install dependencies: npm install
2. Create a Postgres database and set DATABASE_URL
3. Run Prisma migrations: npx prisma migrate dev --name init
4. Start the frontend: npm run dev
5. Start the API: node server.js

## Production deployment
- Deploy Next.js app to Vercel
- Deploy Express API to Railway, Render, or Fly.io
- Configure Stripe, Flutterwave, Cloudinary, OpenAI, and Socket.io env vars
- Enable HTTPS and secure cookie auth
