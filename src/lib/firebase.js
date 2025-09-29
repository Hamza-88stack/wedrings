import { initializeApp } from 'firebase/app'
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

// Phone verification functions
export const setupRecaptcha = (containerId) => {
  return new RecaptchaVerifier(auth, containerId, {
    size: 'invisible',
    callback: (response) => {
      console.log('reCAPTCHA solved')
    },
    'expired-callback': () => {
      console.log('reCAPTCHA expired')
    }
  })
}

export const sendOTP = async (phoneNumber, recaptchaVerifier) => {
  try {
    const confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber,
      recaptchaVerifier
    )
    return confirmationResult
  } catch (error) {
    console.error('Error sending OTP:', error)
    throw error
  }
}

export const verifyOTP = async (confirmationResult, otp) => {
  try {
    const result = await confirmationResult.confirm(otp)
    return result.user
  } catch (error) {
    console.error('Error verifying OTP:', error)
    throw error
  }
}

// Format phone number for Firebase (add country codes)
export const formatPhoneNumber = (phone) => {
  if (phone.startsWith('+')) return phone
  if (phone.startsWith('92')) return `+${phone}` // Pakistan
  if (phone.startsWith('91')) return `+${phone}` // India
  
  // Auto-detect country based on number length and pattern
  if (phone.length === 12 && phone.startsWith('92')) {
    return `+${phone}` // Pakistan format: 923090010001
  }
  if (phone.length === 10) {
    return `+91${phone}` // India format: assume 10 digits are Indian
  }
  
  // Default to Pakistan for 11-12 digit numbers starting with 3
  if (phone.length >= 10 && phone.startsWith('3')) {
    return `+92${phone}`
  }
  
  return `+91${phone}` // Default fallback
}

// Test phone numbers for development (no SMS cost)
export const TEST_PHONE_NUMBERS = {
  '+923090010001': '123456', // User's Pakistan number
  '+919876543210': '123456', // India test number
  '+911234567890': '123456', // India test number
  '+916789012345': '123456', // India test number
  '+923001234567': '123456', // Pakistan test number
  '+923331234567': '123456'  // Pakistan test number
}

// Check if phone number is a test number
export const isTestPhoneNumber = (phoneNumber) => {
  return TEST_PHONE_NUMBERS.hasOwnProperty(phoneNumber)
}

// Get test OTP for test phone numbers
export const getTestOTP = (phoneNumber) => {
  return TEST_PHONE_NUMBERS[phoneNumber] || null
}
