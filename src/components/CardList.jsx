import React, { useState, useMemo } from 'react'
import CardItem from './CardItem'
import Pagination from './Pagination'
import itemsData from '../data/items.json'
import '../styles/CardList.css'

export default function CardList() {
  const perPage = 6
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(itemsData.length / perPage)

  const pageItems = useMemo(() => {
    const start = (page - 1) * perPage
    return itemsData.slice(start, start + perPage)
  }, [page])

  return (
    <section className="list-page">
      <h2>Artículos</h2>
      <div className="cards-grid">
        {pageItems.map(item => (
          <CardItem key={item.id} item={item} />
        ))}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  )
}
