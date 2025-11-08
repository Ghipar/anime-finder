// src/features/detail/DetailPage.tsx
import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../app/store'
import { fetchAnimeDetail } from './detailSlice'

export default function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { anime, status, error } = useSelector((state: RootState) => state.detail)

  useEffect(() => {
    if (id) dispatch(fetchAnimeDetail(id))
  }, [dispatch, id])

  return (
    <div style={{ padding: '1rem 2rem' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        ← Back
      </button>

      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p style={{ color: 'red' }}>{error}</p>}
      {anime && (
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          <img
            src={anime.images?.jpg?.image_url}
            alt={anime.title}
            style={{
              width: '250px',
              borderRadius: '10px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            }}
          />
          <div>
            <h1>{anime.title}</h1>
            <p><b>Score:</b> {anime.score ?? 'N/A'}</p>
            <p><b>Episodes:</b> {anime.episodes ?? 'Unknown'}</p>
            <p><b>Status:</b> {anime.status}</p>
            <p><b>Synopsis:</b> {anime.synopsis}</p>
          </div>
        </div>
      )}
    </div>
  )
}
