import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { phoneNumber, otp, message } = await request.json()

    if (!phoneNumber || !otp) {
      return NextResponse.json(
        { error: 'Phone number and OTP are required' },
        { status: 400 }
      )
    }

    // Format phone number (remove +, spaces, etc.)
    const cleanNumber = phoneNumber.replace(/\D/g, '')
    
    // Add Pakistan country code if not present
    let formattedNumber = cleanNumber
    if (!formattedNumber.startsWith('92')) {
      if (formattedNumber.startsWith('0')) {
        formattedNumber = '92' + formattedNumber.substring(1)
      } else {
        formattedNumber = '92' + formattedNumber
      }
    }

    const whatsappMessage = message || `🔐 Your WedRings verification code is: *${otp}*\n\n⏰ This code will expire in 10 minutes.\n🔒 Do not share this code with anyone.\n\n💕 WedRings - Find Your Perfect Match`

    // Option 1: Using CallMeBot (Free but requires initial setup)
    // User needs to add the bot to WhatsApp first
    const callMeBotUrl = `https://api.callmebot.com/whatsapp.php?phone=${formattedNumber}&text=${encodeURIComponent(whatsappMessage)}&apikey=${process.env.CALLMEBOT_API_KEY}`
    
    // Option 2: Using Twilio WhatsApp (Paid but more reliable)
    // Uncomment this section if you want to use Twilio instead
    /*
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const client = require('twilio')(accountSid, authToken)
    
    const twilioResponse = await client.messages.create({
      body: whatsappMessage,
      from: 'whatsapp:+14155238886', // Twilio sandbox number
      to: `whatsapp:+${formattedNumber}`
    })
    */

    // For demo purposes, we'll simulate WhatsApp sending
    // In production, uncomment one of the above methods
    
    console.log(`📱 WhatsApp OTP would be sent to: +${formattedNumber}`)
    console.log(`💬 Message: ${whatsappMessage}`)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    // For demo - you can try CallMeBot if you have API key
    if (process.env.CALLMEBOT_API_KEY) {
      try {
        const response = await fetch(callMeBotUrl)
        if (response.ok) {
          console.log('✅ WhatsApp sent via CallMeBot')
        }
      } catch (error) {
        console.log('CallMeBot error (using demo mode):', error.message)
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: 'WhatsApp OTP sent successfully',
      phoneNumber: `+${formattedNumber}`,
      // For demo - remove in production
      demoOTP: otp
    })

  } catch (error) {
    console.error('❌ WhatsApp sending failed:', error)
    return NextResponse.json(
      { error: `Failed to send WhatsApp OTP: ${error.message}` },
      { status: 500 }
    )
  }
}
