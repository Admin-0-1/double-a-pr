'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import {
  INQUIRY_STATUSES,
  deleteInquiryById,
  getInquiryById,
  updateInquiryStatus,
} from '@/lib/inquiries'

function go(path, params = {}) {
  const qs = new URLSearchParams(params).toString()
  revalidatePath('/admin/inquiries', 'layout')
  redirect(qs ? `${path}?${qs}` : path)
}

const STATUS_LABEL = {
  new: 'new',
  read: 'read',
  replied: 'replied',
  archived: 'archived',
}

export async function updateInquiryStatusAction(formData) {
  await requireAdmin('/admin/inquiries')

  const id = String(formData.get('id') || '')
  const status = String(formData.get('status') || '')
  if (!INQUIRY_STATUSES.includes(status)) go('/admin/inquiries', { error: 'Invalid inquiry status.' })

  const existing = await getInquiryById(id)
  if (!existing) go('/admin/inquiries', { error: 'Inquiry not found.' })

  await updateInquiryStatus(id, status)
  go(`/admin/inquiries/${id}`, { ok: `Inquiry marked as ${STATUS_LABEL[status]}.` })
}

export async function deleteInquiryAction(formData) {
  await requireAdmin('/admin/inquiries')

  const id = String(formData.get('id') || '')
  const existing = await getInquiryById(id)
  if (!existing) go('/admin/inquiries', { error: 'Inquiry not found.' })

  await deleteInquiryById(id)
  go('/admin/inquiries', { ok: 'Inquiry deleted.' })
}
