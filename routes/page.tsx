import { requireApp, getAdminSupabase } from '@/sdk'
import type { DlogEntry } from './_types'
import { EntryForm } from './components/EntryForm'
import { EntryList } from './components/EntryList'

export default async function DailyLogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const ctx = await requireApp(slug, 'daily-log')

  const supabase = getAdminSupabase()
  const { data } = await supabase
    .from('dlog_entries')
    .select('*')
    .eq('organization_id', ctx.actor.organizationId)
    .eq('user_id', ctx.actor.userId)
    .order('entry_date', { ascending: false })
    .limit(30)

  const entries = (data ?? []) as DlogEntry[]

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">日報記録</h1>
      <EntryForm slug={slug} />
      <EntryList entries={entries} slug={slug} />
    </div>
  )
}
