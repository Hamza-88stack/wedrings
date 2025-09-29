// WhatsApp OTP service using free APIs
// Using CallMeBot API (free) or Twilio WhatsApp API

export async function sendWhatsAppOTP(phoneNumber, otp) {
  try {
    // Call our local API route for WhatsApp
    const response = await fetch('/api/send-whatsapp-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phoneNumber,
        otp,
        message: `Your WedRings verification code is: ${otp}\n\nThis code will expire in 10 minutes.\n\nDo not share this code with anyone.`
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error || 'Failed to send WhatsApp OTP')
    }

    const result = await response.json()
    return { success: true, data: result }
  } catch (error) {
    console.error('WhatsApp OTP error:', error)
    return { success: false, error: error.message }
  }
}

// Format phone number for WhatsApp (remove special characters, add country code)
export function formatWhatsAppNumber(phoneNumber) {
  // Remove all non-digits
  let cleaned = phoneNumber.replace(/\D/g, '')
  
  // Add Pakistan country code if not present
  if (!cleaned.startsWith('92')) {
    if (cleaned.startsWith('0')) {
      cleaned = '92' + cleaned.substring(1)
    } else {
      cleaned = '92' + cleaned
    }
  }
  
  return cleaned
}

// Validate WhatsApp number format
export function isValidWhatsAppNumber(phoneNumber) {
  const cleaned = phoneNumber.replace(/\D/g, '')
  // Pakistani numbers: 11 digits total (92 + 9 digits)
  return cleaned.length >= 10 && cleaned.length <= 13
}
