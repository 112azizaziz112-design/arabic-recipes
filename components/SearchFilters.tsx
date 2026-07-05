'use client'
import { useRouter, useSearchParams } from 'next/navigation'

export default function SearchFilters({ countries, categories }: any) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    router.push(`/?${params.toString()}`)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <input
        type="text"
        placeholder="ابحث عن وصفة..."
        className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
        defaultValue={searchParams.get('q') || ''}
        onChange={(e) => updateFilter('q', e.target.value)}
      />
      
      <select 
        className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
        defaultValue={searchParams.get('country') || ''}
        onChange={(e) => updateFilter('country', e.target.value)}
      >
        <option value="">كل الدول</option>
        {countries.map((c: any) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select 
        className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
        defaultValue={searchParams.get('type') || ''}
        onChange={(e) => updateFilter('type', e.target.value)}
      >
        <option value="">كل الأنواع</option>
        {categories.map((cat: any) => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
    </div>
  )
}