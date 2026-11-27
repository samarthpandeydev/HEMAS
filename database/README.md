# StateLayer Database Setup

## 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Get your Project URL and Anon Key from Project Settings → API
3. Add these to your `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 2. Run Database Schema
1. Go to Supabase Dashboard → SQL Editor
2. Create a New Query
3. Copy and paste the contents of `database/schema.sql`
4. Click Run

This will create all tables:
- `profiles` - User profiles with onboarding status
- `workspaces` - Organization workspaces
- `memories` - User's stored memories/knowledge
- `channels` - Integration channels
- `integrations` - Connected third-party services

## 3. Configure Authentication
1. Go to Authentication → Settings
2. Enable Email provider
3. Configure Site URL: `http://localhost:3000` (for development)
4. Enable "Confirm email" for email verification

## 4. Test the Flow
1. Sign up at `/signup` - you'll get an email confirmation popup
2. Confirm your email via the link sent to your inbox
3. Log in at `/login`
4. Complete the 5-step onboarding
5. Access your dashboard at `/dashboard`

## Features Implemented

### Authentication
- Email/password signup with confirmation
- Login with session management
- Protected routes middleware
- Automatic redirects based on auth state

### Onboarding (5 Steps)
1. Create workspace (name + company size)
2. Select purpose (personal/team/company/client)
3. Choose category (development/research/product/design/other)
4. Add context description
5. Review and complete

### Dashboard
- Real-time stats from database
- User profile display with dropdown
- Workspace name in breadcrumb
- Logout functionality
- Loading states

### Database Schema
All tables have Row Level Security (RLS) enabled - users can only access their own data.

## API Routes

The app uses Supabase client for:
- Auth state management
- CRUD operations on all tables
- Real-time subscriptions (can be added)
