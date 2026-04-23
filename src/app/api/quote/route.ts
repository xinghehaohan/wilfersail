import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const body = await req.json()

  const {
    boatType, boatLength, boatMake,
    sailType, material, notes,
    firstName, lastName, email, phone, company,
  } = body

  if (!email || !firstName || !sailType || !boatType) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const html = `
    <h2>New Quote Request — Wilfer Sails</h2>
    <h3>Boat Details</h3>
    <p><strong>Type:</strong> ${boatType}</p>
    <p><strong>Length:</strong> ${boatLength} ft</p>
    <p><strong>Make/Model:</strong> ${boatMake || '—'}</p>
    <h3>Sail Details</h3>
    <p><strong>Sail Type:</strong> ${sailType}</p>
    <p><strong>Material:</strong> ${material || '—'}</p>
    <p><strong>Notes:</strong> ${notes || '—'}</p>
    <h3>Contact</h3>
    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone || '—'}</p>
    <p><strong>Company:</strong> ${company || '—'}</p>
  `

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY not set')
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 })
  }

  const { Resend } = await import('resend')
  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from: 'Wilfer Sails Website <noreply@wilfersail.com>',
    to: process.env.QUOTE_TO_EMAIL ?? 'Admin@wilfersail.com',
    reply_to: email,
    subject: `Quote Request — ${sailType} for ${firstName} ${lastName}`,
    html,
  })

  if (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
