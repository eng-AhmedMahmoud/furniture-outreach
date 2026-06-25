import { useMemo, useState } from 'react'
import { brands, type Brand } from '../brands'

type Filter = 'all' | 'verified' | 'unknown'
type SortBy = 'followers' | 'city' | 'name'

export function HomePage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('followers')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    let arr: Brand[] = [...brands]
    if (filter === 'verified') arr = arr.filter((b) => b.adStatus === 'no-ads')
    if (filter === 'unknown') arr = arr.filter((b) => b.adStatus === 'unknown')
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      arr = arr.filter(
        (b) =>
          b.handle.toLowerCase().includes(q) ||
          b.name.toLowerCase().includes(q) ||
          b.city.toLowerCase().includes(q),
      )
    }
    arr.sort((a, b) => {
      if (sortBy === 'followers') return b.followersNum - a.followersNum
      if (sortBy === 'city') return a.city.localeCompare(b.city)
      return a.name.localeCompare(b.name)
    })
    return arr
  }, [filter, sortBy, query])

  const verifiedCount = brands.filter((b) => b.adStatus === 'no-ads').length

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-neutral-800 bg-gradient-to-b from-neutral-900 to-neutral-950">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Outreach prospect list — Tanta + Delta region
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Furniture brands not running Meta ads
          </h1>
          <p className="mt-3 max-w-2xl text-neutral-400">
            {brands.length} Instagram pages from Tanta, Gharbia, Mahalla, Mansoura, Kafr El Sheikh
            and Damietta with 2K+ followers. {verifiedCount} verified as having zero active Meta ads
            in Egypt (via Meta Ad Library); the rest are candidates pending verification.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Total brands" value={String(brands.length)} />
            <Stat label="Verified no-ads" value={String(verifiedCount)} />
            <Stat
              label="2K+ followers"
              value={String(brands.filter((b) => b.followersNum >= 2000).length)}
            />
            <Stat
              label="Cities covered"
              value={String(new Set(brands.map((b) => b.city.split('·')[0].trim())).size)}
            />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search handle, name, city…"
            className="w-full max-w-xs rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm placeholder:text-neutral-500 focus:border-amber-500/50 focus:outline-none"
          />
          <Tabs
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'verified', label: 'Verified no-ads' },
              { value: 'unknown', label: 'Needs check' },
            ]}
          />
          <div className="ml-auto flex items-center gap-2 text-xs text-neutral-400">
            Sort
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="rounded-md border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs text-neutral-200"
            >
              <option value="followers">Followers ↓</option>
              <option value="city">City</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <BrandCard key={b.handle} brand={b} />
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-10 rounded-lg border border-neutral-800 bg-neutral-900 px-6 py-12 text-center text-neutral-500">
            No matches.
          </div>
        )}
      </section>

      <footer className="border-t border-neutral-800 px-6 py-8 text-center text-xs text-neutral-500">
        Data sources: Instagram public profiles · Meta Ad Library (Egypt) · Google search snippets.
        Verified = checked against Meta Ad Library on{' '}
        {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}.
      </footer>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3">
      <div className="text-xs uppercase tracking-wide text-neutral-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-neutral-100">{value}</div>
    </div>
  )
}

function Tabs<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
}) {
  return (
    <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-1 text-xs">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={
              'rounded-md px-3 py-1.5 transition ' +
              (active
                ? 'bg-amber-500 text-neutral-950 font-medium'
                : 'text-neutral-400 hover:text-neutral-200')
            }
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

function BrandCard({ brand }: { brand: Brand }) {
  const verified = brand.adStatus === 'no-ads'
  return (
    <a
      href={`https://instagram.com/${brand.handle}`}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col rounded-xl border border-neutral-800 bg-neutral-900 p-4 transition hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-neutral-900/80"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-neutral-100">{brand.name}</div>
          <div className="mt-0.5 truncate font-mono text-xs text-neutral-500">@{brand.handle}</div>
        </div>
        <span
          className={
            'shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ' +
            (verified
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-neutral-700 bg-neutral-800 text-neutral-400')
          }
        >
          {verified ? 'no ads' : 'check'}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-4 text-xs text-neutral-400">
        <span className="inline-flex items-center gap-1">
          <span className="text-neutral-500">📍</span>
          {brand.city}
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-neutral-300">
          <span className="text-neutral-500">👥</span>
          <span className="font-semibold">{brand.followers}</span>
        </span>
      </div>

      {brand.note && (
        <div className="mt-3 line-clamp-2 text-xs text-neutral-500">{brand.note}</div>
      )}
    </a>
  )
}
