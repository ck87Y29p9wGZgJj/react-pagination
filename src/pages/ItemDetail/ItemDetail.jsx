import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { itemsService } from '../../features/items/services/itemsService'
import './ItemDetail.css'

/**
 * Componente para mostrar el detalle de un item
 */
export function ItemDetail() {
  const { id } = useParams()
  const item = itemsService.getById(id)

  if (!item) {
    return (
      <div className="item-detail">
        <h2>No encontrado</h2>
        <p>El artículo que buscas no existe.</p>
        <Link to="/">Volver a la lista</Link>
      </div>
    )
  }

  return (
    <article className="item-detail">
      <img 
        src={item.image} 
        alt={item.title} 
        className="detail-image"
        loading="lazy"
      />
      <h2>{item.title}</h2>
      <p className="detail-meta">{item.date} • {item.tags.join(', ')}</p>
      <p className="detail-content">{item.content}</p>
      <Link to="/" className="back-link">← Volver</Link>
    </article>
  )
}

export default ItemDetail
