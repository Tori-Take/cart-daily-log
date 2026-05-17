'use client'

import { useState } from 'react'
import { createEntry } from '../server/entries'

export function EntryForm({ slug }: { slug: string }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    const result = await createEntry(slug, title.trim(), content.trim())
    setSaving(false)
    if (result.ok) {
      setTitle('')
      setContent('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded p-4 space-y-3">
      <input
        type="text"
        placeholder="タイトル"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded px-3 py-2"
        required
      />
      <textarea
        placeholder="業務内容..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border rounded px-3 py-2 min-h-[80px]"
      />
      <button
        type="submit"
        disabled={saving || !title.trim()}
        className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
      >
        {saving ? '保存中...' : '日報を投稿'}
      </button>
    </form>
  )
}
