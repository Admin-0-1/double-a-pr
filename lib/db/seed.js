import crypto from 'node:crypto'
import { hashPassword } from '@/lib/password'

const DAY = 86400000

function iso(offsetMs = 0) {
  return new Date(Date.now() + offsetMs).toISOString()
}

/**
 * Seeds the database on first open: the first admin user (from ADMIN_EMAIL /
 * ADMIN_PASSWORD env vars) plus default settings and sample content.
 * Runs inside the database lock, so it is synchronous.
 */
export function seedDatabase(db) {
  const now = iso()

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@doubleapr.com').trim().toLowerCase()
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe!2026'
  const adminName = (process.env.ADMIN_NAME || 'Administrator').trim() || 'Administrator'
  const adminId = crypto.randomUUID()

  db.run(
    'INSERT INTO users (id, email, full_name, password_hash, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [adminId, adminEmail, adminName, hashPassword(adminPassword), 'admin', now, now]
  )

  db.run(
    'INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)',
    [
      'site',
      JSON.stringify({
        name: 'Double A Public Relations',
        tagline: 'Strategic Communications. Purposeful Storytelling. Lasting Impact.',
        description: 'Boutique strategic communications and public relations consultancy in Nairobi, Kenya.',
        email: 'doubleapublicrelations@gmail.com',
        phone: '0726134512',
        address: 'Nairobi, Kenya',
      }),
      now,
    ]
  )
  db.run(
    'INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)',
    [
      'social',
      JSON.stringify({
        linkedin: 'https://www.linkedin.com/company/double-a-public-relations',
      }),
      now,
    ]
  )

  const content = `Applying for a Kenyan passport has moved online. The days of queuing for hours at Nyayo House are largely behind us — now, you book your appointment through eCitizen and attend a biometrics capture session at your chosen immigration office.

Here is the step-by-step process.

## 1. Register on eCitizen
Visit ecitizen.go.ke and create an account using your Kenyan ID number and a valid email address. Verify your email before logging in.

## 2. Select the passport service
Once logged in, choose "Department of Immigration Services" and then "Passport Application." Select whether you are applying for a new passport, a renewal, or a replacement.

## 3. Fill in the application form
You will need:
- Your Kenyan national ID (or birth certificate for minors)
- Your parents' ID numbers and details
- Your place of birth and current residential address
- A recent passport-size photograph (digital upload)

## 4. Pay the fees
Passport fees depend on the type of application and processing speed. Payment is made via eCitizen using M-Pesa or card. Keep the receipt — you will need it at your appointment.

## 5. Book your appointment
Choose an immigration office and pick an available date and time slot. Slots fill quickly, so book as soon as your payment is confirmed.

## 6. Attend your appointment
Bring the printed appointment confirmation, original ID, payment receipt, and old passport for renewals. Biometrics are captured at the office.`

  db.run(
    `INSERT INTO blogs (id, author_id, author_name, title, slug, excerpt, content, category, status, is_featured, is_breaking, views, published_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published', 1, 0, 0, ?, ?, ?)`,
    [
      crypto.randomUUID(),
      adminId,
      'Double A PR Desk',
      'How to Book a Passport Appointment in Kenya — Step-by-Step Guide',
      'how-to-book-a-passport-appointment-in-kenya',
      'Everything you need to know about booking a Kenyan passport appointment online: eCitizen registration, fees, required documents, and what to expect at the immigration office.',
      content,
      'blog',
      iso(-2 * DAY),
      iso(-2 * DAY),
      iso(-2 * DAY),
    ]
  )

}
