import { useEffect } from 'react'
import { games, categories } from '../data/games.js'
import CategoryCard from '../components/CategoryCard.jsx'
import PageBanner from '../components/PageBanner.jsx'

export default function Categories() {
  useEffect(() => { document.title = 'Categories – NEXORA' }, [])

  return <>
    <PageBanner type="categories" code="NX / 02" eyebrow="World selection / 02" title="Find your kind of adventure." description="Choose a genre and jump straight into the worlds that fit your play style." />
    <section className="wrap pad catalog-content categories-content">
      <div className="catalog-heading"><div><span>SELECT YOUR ARENA</span><h2>Game categories</h2></div><p>{games.length} games across {categories.length} genres</p></div>
      <div className="catgrid">
        {categories.map((category, index) => {
          const count = games.filter(game => game.cat === category.name).length
          return <CategoryCard key={category.name} category={category} count={count} index={index} />
        })}
      </div>
    </section>
  </>
}

