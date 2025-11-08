// src/features/search/AnimeCard.tsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

interface AnimeCardProps {
  anime: any
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/anime/${anime.mal_id}`)}
      style={{
        cursor: 'pointer',
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <img
        src={anime.images?.jpg?.image_url}
        alt={anime.title}
        style={{ width: '100%', height: '250px', objectFit: 'cover' }}
      />
      <div style={{ padding: '0.5rem' }}>
        <h3 style={{ fontSize: '0.95rem', textAlign: 'center' }}>{anime.title}</h3>
      </div>
    </div>
  )
}
