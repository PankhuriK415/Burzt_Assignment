# Audio Transcript Admin Dashboard

A production-ready full-stack Next.js application for transcribing audio files using Gemini API.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Railway compatible)
- **ORM**: Prisma
- **Auth**: Better Auth
- **AI**: Gemini 1.5 Flash
- **Styling**: Tailwind CSS + Framer Motion

## Setup Instructions

1. **Clone and Install**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file with the following:
   ```env
   DATABASE_URL="your_postgresql_url"
   BETTER_AUTH_SECRET="random_long_string"
   GEMINI_API_KEY="your_google_gemini_api_key"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

3. **Database Setup**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

4. **Run Locally**:
   ```bash
   npm run dev
   ```

## Admin Credentials
- **Username**: `admin`
- **Password**: `password123`
*(Can be changed in `prisma/seed.js`)*

## Features
- **Secure Auth**: Admin-only access with Better Auth.
- **AI Transcription**: High-accuracy transcription via Gemini API.
- **Premium UI**: Modern dark-mode dashboard with Framer Motion animations.
- **Zero Storage**: Audio files are processed in-memory and never stored.

## Deployment (Railway)
1. Connect your GitHub repository to Railway.
2. Add a PostgreSQL database service.
3. Set the environment variables in Railway dashboard.
4. Railway will automatically detect the Next.js project and deploy.
