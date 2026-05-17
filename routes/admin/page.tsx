import { requireApp, getAdminSupabase } from '@/sdk'
import type { DlogEntry } from '../_types'

export default async function AdminPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const ctx = await requireApp(slug, 'daily-log')

  if (ctx.role !== 'admin') {
    const { notFound } = await import('next/navigation')
    notFound()
  }

  const supabase = getAdminSupabase()
  const { data } = await supabase
    .from('dlog_entries')
    .select('*')
    .eq('organization_id', ctx.actor.organizationId)
    .order('entry_date', { ascending: false })
    .limit(100)

  const entries = (data ?? []) as DlogEntry[]

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">日報管理 (全メンバー)</h1>
      <p className="text-sm text-gray-500">全 {entries.length} 件</p>
      <div className="space-y-3">
        {entries.map((entry) => (
          <div key={entry.id} className="border rounded p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{entry.title}</p>
                <p className="text-sm text-gray-500">{entry.entry_date}</p>
              </div>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                {entry.user_id.slice(0, 8)}
              </span>
            </div>
            {entry.content && (
              <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">{entry.content}</p>
            )}
          </div>
        ))}
        {entries.length === 0 && (
          <p className="text-gray-400 text-center py-8">日報がまだありません</p>
        )}
      </div>
    </div>
  )
}
