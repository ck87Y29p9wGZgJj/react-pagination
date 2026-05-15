import React, { useState, useMemo, useCallback, memo } from 'react'
import CardItem from './CardItem'
import Pagination from './Pagination'
import itemsData from '../data/items.json'
import '../styles/CardList.css'

const MemoizedCardItem = memo(CardItem)
const MemoizedPagination = memo(Pagination)

export default function CardList() {
  const perPage = 6
  const [page, setPage] = useState(1)
  
  const totalPages = useMemo(() => Math.ceil(itemsData.length / perPage), [])
  
  const pageItems = useMemo(() => {
    const start = (page - 1) * perPage
    return itemsData.slice(start, start + perPage)
  }, [page])
  
  const handlePageChange = useCallback((newPage) => {
    setPage(newPage)
  }, [])
  
  return (
    <section className="list-page">
      <h2>Artículos</h2>
      <div className="cards-grid">
        {pageItems.map(item => (
          <MemoizedCardItem key={item.id} item={item} />
        ))}
      </div>

      <MemoizedPagination 
        currentPage={page} 
        totalPages={totalPages} 
        onPageChange={handlePageChange} 
      />
    </section>
  )
}
