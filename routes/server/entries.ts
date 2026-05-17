'use server'

import { getAdminSupabase, requireApp } from '@/sdk'
import { revalidatePath } from 'next/cache'

export async function createEntry(slug: string, title: string, content: string) {
  const ctx = await requireApp(slug, 'daily-log')
  const supabase = getAdminSupabase()

  const { error } = await supabase.from('dlog_entries').insert({
    organization_id: ctx.actor.organizationId,
    user_id: ctx.actor.userId,
    title,
    content,
  })

  if (error) return { ok: false, error: error.message }
  revalidatePath(`/org/${slug}/apps/daily-log`)
  return { ok: true }
}

export async function deleteEntry(slug: string, entryId: string) {
  const ctx = await requireApp(slug, 'daily-log')
  const supabase = getAdminSupabase()

  const { error } = await supabase
    .from('dlog_entries')
    .delete()
    .eq('id', entryId)
    .eq('organization_id', ctx.actor.organizationId)

  if (error) return { ok: false, error: error.message }
  revalidatePath(`/org/${slug}/apps/daily-log`)
  return { ok: true }
}
