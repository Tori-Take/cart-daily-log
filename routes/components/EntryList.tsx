'use client'

import { useState } from 'react'
import type { DlogEntry } from '../_types'
import { deleteEntry } from '../server/entries'

export function EntryList({ entries, slug }: { entries: DlogEntry[]; slug: string }) {
  const [deleting, setDeleting] = useState<string | null>(null)

  async function handleDelete(id: string) {
    setDeleting(id)
    await deleteEntry(slug, id)
    setDeleting(null)
  }

  if (entries.length === 0) {
    return <p className="text-gray-400 text-center py-8">日報がまだありません</p>
  }

  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <div key={entry.id} className="border rounded p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-medium">{entry.title}</p>
              <p className="text-sm text-gray-500">{entry.entry_date}</p>
            </div>
            <button
              onClick={() => handleDelete(entry.id)}
              disabled={deleting === entry.id}
              className="text-xs text-red-500 hover:text-red-700"
            >
              {deleting === entry.id ? '...' : '削除'}
            </button>
          </div>
          {entry.content && (
            <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">{entry.content}</p>
          )}
        </div>
      ))}
    </div>
  )
}
