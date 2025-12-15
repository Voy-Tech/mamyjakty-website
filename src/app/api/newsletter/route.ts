import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Here you would integrate with MailerLite, ConvertKit, etc.
    // For MVP we just log it.
    console.log('Newsletter subscription:', email)

    return NextResponse.json({ success: true, message: 'Subscribed successfully' })
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
