# WedRings - Matrimonial Website

A complete matrimonial platform similar to Shaadi.com built with Next.js, Supabase, and modern web technologies.

## Features

- **Complete Authentication System**
  - Google OAuth integration
  - Phone number verification with OTP
  - Multi-step profile creation
  - Session management with NextAuth.js

- **Profile Management**
  - Detailed user profiles with personal, educational, and professional information
  - Photo upload and management
  - Partner preferences and matching criteria
  - Profile verification system

- **Rishta/Matches System**
  - Smart matching algorithm based on preferences
  - Advanced filtering options (age, location, religion, education, etc.)
  - Send/receive interest functionality
  - Profile browsing with detailed information

- **Messaging System**
  - Real-time messaging between matched users
  - Secure chat interface
  - Message history and read receipts
  - Conversation management

- **Modern UI/UX**
  - Responsive design matching Shaadi.com aesthetics
  - Beautiful landing page with success stories
  - Professional dashboard and user interface
  - Mobile-friendly design

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Real-time)
- **Authentication**: NextAuth.js with Google OAuth
- **Phone Verification**: Firebase Authentication
- **UI Components**: Radix UI, Lucide React Icons
- **Form Handling**: React Hook Form with Zod validation
- **Styling**: Tailwind CSS with custom design system

## Prerequisites

Before setting up the project, make sure you have:

1. **Node.js** (v18 or higher)
2. **npm** or **yarn** package manager
3. **Supabase Account** - [Sign up here](https://supabase.com)
4. **Google Cloud Console Account** - For OAuth
5. **Firebase Account** - For phone verification

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd wedrings
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Firebase Configuration (for phone verification)
NEXT_PUBLIC_FIREBASE_API_KEY=your-firebase-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-firebase-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-firebase-app-id
```

### 3. Supabase Setup

#### A. Create a New Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project
3. Copy your project URL and anon key to `.env.local`

#### B. Set Up Database Schema

1. Go to SQL Editor in your Supabase dashboard
2. Copy and paste the contents of `supabase/schema.sql`
3. Run the SQL to create all necessary tables and policies

#### C. Configure Authentication

1. Go to Authentication > Settings in Supabase
2. Enable Google OAuth provider
3. Add your Google OAuth credentials
4. Set Site URL to `http://localhost:3000` (for development)

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
6. Copy Client ID and Client Secret to `.env.local`

### 5. Firebase Setup (Phone Verification)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Authentication
4. Enable Phone authentication provider
5. Get your Firebase config from Project Settings
6. Copy all Firebase config values to `.env.local`

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
wedrings/
├── src/
│   ├── app/
│   │   ├── api/auth/[...nextauth]/     # NextAuth API routes
│   │   ├── auth/                       # Authentication pages
│   │   │   ├── signin/                 # Sign in page
│   │   │   ├── signup/                 # Sign up page
│   │   │   └── complete-profile/       # Profile creation
│   │   ├── dashboard/                  # Main dashboard
│   │   ├── messages/                   # Messaging system
│   │   ├── globals.css                 # Global styles
│   │   ├── layout.js                   # Root layout
│   │   └── page.js                     # Landing page
│   ├── components/
│   │   └── ui/                         # Reusable UI components
│   └── lib/
│       ├── auth.js                     # NextAuth configuration
│       ├── firebase.js                 # Firebase configuration
│       └── utils.js                    # Utility functions
├── config/
│   └── supabase.js                     # Supabase client configuration
├── supabase/
│   └── schema.sql                      # Database schema
└── package.json
```

## Key Features Implementation

### Authentication Flow

1. **Sign Up**: Users can register using Google OAuth or phone number
2. **Phone Verification**: OTP verification for phone-based registration
3. **Profile Creation**: Multi-step form to complete user profile
4. **Sign In**: Support for both Google and phone-based login

### Matching System

1. **Profile Discovery**: Browse profiles based on preferences
2. **Advanced Filtering**: Filter by age, location, religion, education, etc.
3. **Interest Management**: Send/receive interests with custom messages
4. **Match Acceptance**: Accept/decline incoming interests

### Messaging

1. **Real-time Chat**: Instant messaging between matched users
2. **Conversation List**: Organized list of all conversations
3. **Message History**: Persistent message storage
4. **Read Receipts**: Track message read status

## Database Schema

The application uses the following main tables:

- `profiles` - User profile information
- `photos` - User photos
- `preferences` - Partner preferences
- `matches` - Connection requests and matches
- `messages` - Chat messages
- `interests` - User interests/hobbies
- `subscriptions` - Premium subscriptions
- `profile_views` - Profile view tracking

## Deployment

### Vercel Deployment (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add all environment variables in Vercel dashboard
4. Update Supabase and Google OAuth redirect URLs for production
5. Deploy

### Environment Variables for Production

Make sure to update these URLs for production:
- `NEXTAUTH_URL` - Your production domain
- Google OAuth redirect URIs
- Supabase Site URL in authentication settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the setup instructions

## License

This project is licensed under the MIT License.

---

**Note**: This is a complete matrimonial platform with all essential features. Make sure to configure all services properly before deployment. The application includes phone verification, Google OAuth, real-time messaging, and a comprehensive matching system similar to Shaadi.com.
