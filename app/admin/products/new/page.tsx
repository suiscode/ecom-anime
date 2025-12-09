// app/admin/products/new/page.tsx
'use client'

import { useState } from 'react'

export default function NewProductPage() {
  const [title, setTitle] = useState('')
  const [sku, setSku] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, sku })
    })
    if (res.ok) alert('Product created!')
    else alert('Error creating product.')
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block mb-1">Title</label>
          <input
            className="w-full border px-2 py-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1">SKU</label>
          <input
            className="w-full border px-2 py-1"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Create
        </button>
      </form>
    </div>
  )
}
