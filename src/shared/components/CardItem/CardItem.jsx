import React from 'react'
import { Link } from 'react-router-dom'
import './CardItem.css'

/**
 * Componente para mostrar una tarjeta de item individual
 * @param {Object} props - Propiedades del componente
 * @param {Object} props.item - Datos del item a mostrar
 */
export function CardItem({ item }) {
  return (
    <article className="card">
      <img 
        className="card-image" 
        src={item.image} 
        alt={item.title} 
        loading="lazy"
      />
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-summary">{item.summary}</p>
        <div className="card-meta">
          <small>{item.date}</small>
          <Link to={`/items/${item.id}`} className="card-link">Ver más</Link>
        </div>
      </div>
    </article>
  )
}

export default CardItem
