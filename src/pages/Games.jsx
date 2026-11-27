import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import GameCard from '../components/GameCard.jsx'
import PageBanner from '../components/PageBanner.jsx'
import { games, categories } from '../data/games.js'

export default function Games() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [platform, setPlatform] = useState('All')
  const [sort, setSort] = useState('rating')
  const [visibleCount, setVisibleCount] = useState(6)
  const category = searchParams.get('cat') || 'All'

  useEffect(() => { document.title = 'Games – NEXORA' }, [])

  const list = useMemo(() => games
    .filter(game => game.title.toLowerCase().includes(query.toLowerCase()) && (category === 'All' || game.cat === category) && (platform === 'All' || game.platforms.includes(platform)))
    .sort((a, b) => sort === 'rating' ? b.rating - a.rating : sort === 'year' ? b.year - a.year : a.title.localeCompare(b.title)), [query, category, platform, sort])

  return <>
    <PageBanner type="games" code="NX / 01" eyebrow="Game archive / 01" title="Choose your next world." description="Discover acclaimed adventures, legendary battles, and new worlds worth getting lost in." />
    <section className="wrap pad catalog-content">
      <div className="catalog-heading"><div><span>THE COLLECTION</span><h2>Browse games</h2></div><p>{list.length} {list.length === 1 ? 'result' : 'results'} available</p></div>
      <div className="filters">
        <input aria-label="Search games" placeholder="Search games" value={query} onChange={event => { setQuery(event.target.value); setVisibleCount(6) }} />
        <select aria-label="Category" value={category} onChange={event => setSearchParams(event.target.value === 'All' ? {} : { cat: event.target.value })}><option>All</option>{categories.map(item => <option key={item.name}>{item.name}</option>)}</select>
        <select aria-label="Platform" value={platform} onChange={event => setPlatform(event.target.value)}>{['All', 'PC', 'PS5', 'Xbox', 'Mobile'].map(item => <option key={item}>{item}</option>)}</select>
        <select aria-label="Sort" value={sort} onChange={event => setSort(event.target.value)}><option value="rating">Top rated</option><option value="year">Newest</option><option value="title">A–Z</option></select>
      </div>
      {list.length ? <div className="gamegrid">{list.slice(0, visibleCount).map(game => <GameCard key={game.slug} game={game} />)}</div> : <p className="mut">No games match. Clear a filter to see more.</p>}
      {visibleCount < list.length && <button className="btn center" onClick={() => setVisibleCount(visibleCount + 6)}>Load more</button>}
    </section>
  </>
}

