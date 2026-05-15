import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import '../styles/CardItem.css'

function CardItem({ item }) {
  return (
    <article className="card">
      <img className="card-image" src={item.image} alt={item.title} loading="lazy" />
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

export default memo(CardItem)
