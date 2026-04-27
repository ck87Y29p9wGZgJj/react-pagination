import React from 'react'
import { CardItem } from '../CardItem/CardItem'
import { Pagination } from '../Pagination/Pagination'
import { useItems } from '../../../features/items/hooks/useItems'
import './CardList.css'

/**
 * Componente para mostrar una lista de items con paginación
 * @param {Object} props - Propiedades del componente
 * @param {number} props.perPage - Cantidad de items por página (default: 6)
 */
export function CardList({ perPage = 6 }) {
  const { items, pagination, actions } = useItems(perPage)

  return (
    <section className="list-page">
      <h2>Artículos</h2>
      <div className="cards-grid">
        {items.map(item => (
          <CardItem key={item.id} item={item} />
        ))}
      </div>

      <Pagination 
        currentPage={pagination.currentPage} 
        totalPages={pagination.totalPages} 
        onPageChange={actions.goToPage}
        hasPrev={pagination.hasPrev}
        hasNext={pagination.hasNext}
      />
    </section>
  )
}

export default CardList
