'use client'

import Link from 'next/link'

export default function InquiryReplyLink({
  id,
  email,
  subject,
  currentStatus,
  className = '',
  children = 'Reply',
  ...props
}) {
  const mailtoSubject = `Re: ${subject}`
  const mailtoBody = `%0D%0A%0D%0A---%0D%0AThis is a reply to your inquiry submitted via the Double A PR website.`
  const href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(mailtoSubject)}&body=${mailtoBody}`

  return (
    <Link
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </Link>
  )
}