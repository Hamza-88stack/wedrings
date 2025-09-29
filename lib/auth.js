import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import { supabase } from '../config/supabase'

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      id: 'phone',
      name: 'Phone',
      credentials: {
        phone: { label: 'Phone', type: 'text' },
        otp: { label: 'OTP', type: 'text' }
      },
      async authorize(credentials) {
        try {
          // Verify OTP with Firebase or your OTP service
          const { phone, otp } = credentials
          
          // Check if user exists in Supabase
          const { data: profile, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('phone', phone)
            .single()

          if (error && error.code !== 'PGRST116') {
            throw new Error('Database error')
          }

          if (profile) {
            return {
              id: profile.id,
              email: profile.email,
              phone: profile.phone,
              name: `${profile.first_name} ${profile.last_name}`
            }
          }

          return null
        } catch (error) {
          console.error('Phone auth error:', error)
          return null
        }
      }
    })
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account.provider === 'google') {
        try {
          // Check if user exists in Supabase
          const { data: existingProfile, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('email', user.email)
            .single()

          if (error && error.code !== 'PGRST116') {
            console.error('Database error:', error)
            return false
          }

          // If user doesn't exist, we'll handle profile creation in the registration flow
          if (!existingProfile) {
            // Store temporary user data in session for profile creation
            user.needsProfileCreation = true
          }

          return true
        } catch (error) {
          console.error('Sign in error:', error)
          return false
        }
      }
      return true
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.needsProfileCreation = user.needsProfileCreation
      }
      return token
    },
    async session({ session, token }) {
      session.user.needsProfileCreation = token.needsProfileCreation
      return session
    }
  },
  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup',
    error: '/auth/error'
  },
  session: {
    strategy: 'jwt'
  }
}
