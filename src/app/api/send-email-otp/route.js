import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const { email, otp, subject } = await request.json()

    if (!email || !otp) {
      return NextResponse.json(
        { error: 'Email and OTP are required' },
        { status: 400 }
      )
    }

    // Create transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Email HTML template
    const htmlTemplate = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #0891b2; margin: 0;">WedRings</h1>
          <p style="color: #666; margin: 5px 0;">Find Your Perfect Match</p>
        </div>
        
        <div style="background: #f8fafc; padding: 30px; border-radius: 10px; border: 1px solid #e2e8f0;">
          <h2 style="color: #1e293b; margin-top: 0;">Verify Your Email Address</h2>
          <p style="color: #475569; font-size: 16px; line-height: 1.5;">
            Thank you for joining WedRings! Please use the verification code below to confirm your email address:
          </p>
          
          <div style="background: linear-gradient(135deg, #0891b2, #06b6d4); padding: 25px; text-align: center; margin: 25px 0; border-radius: 8px;">
            <h1 style="color: white; font-size: 36px; margin: 0; letter-spacing: 8px; font-weight: bold;">${otp}</h1>
          </div>
          
          <p style="color: #64748b; font-size: 14px; margin-bottom: 0;">
            • This code will expire in <strong>10 minutes</strong><br>
            • If you didn't request this code, please ignore this email<br>
            • For security, never share this code with anyone
          </p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
          <p style="color: #94a3b8; font-size: 12px; margin: 0;">
            © 2024 WedRings. All rights reserved.
          </p>
        </div>
      </div>
    `

    // Send email
    const info = await transporter.sendMail({
      from: `"WedRings" <${process.env.EMAIL_FROM}>`,
      to: email,
      subject: subject || 'Verify Your Email - WedRings',
      html: htmlTemplate,
    })

    console.log('✅ Email sent successfully:', info.messageId)

    return NextResponse.json({ 
      success: true, 
      message: 'OTP sent successfully',
      messageId: info.messageId
    })

  } catch (error) {
    console.error('❌ Email sending failed:', error)
    return NextResponse.json(
      { error: `Failed to send email: ${error.message}` },
      { status: 500 }
    )
  }
}
