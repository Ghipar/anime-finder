// src/features/search/SearchPage.tsx
import React, { useEffect } from 'react'
import type { TypedUseSelectorHook } from 'react-redux'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../../app/store'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
// import { useAppSelector, useAppDispatch } from '../../app/hooks'
import SearchBar from './SearchBar'
import AnimeCard from './AnimeCard'
import Pagination from './Pagination'
import { fetchSearchResults } from './searchSlices'

export default function SearchPage() {
  const dispatch = useAppDispatch()
  const { q, results, status, error, page } = useAppSelector(state => state.search)

  // ambil hasil awal (opsional)
  useEffect(() => {
    if (q) dispatch(fetchSearchResults({ q, page }))
  }, [dispatch, q, page])

  return (
    <div style={{ padding: '1rem 2rem' }}>
      <h1 style={{ textAlign: 'center' }}>Anime Search</h1>
      <SearchBar />

      {status === 'loading' && <p style={{ textAlign: 'center' }}>Loading...</p>}
      {status === 'failed' && <p style={{ color: 'red' }}>{error}</p>}
      {status === 'succeeded' && results.length === 0 && (
        <p style={{ textAlign: 'center' }}>No results found.</p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        {results.map((anime: any) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>

      <Pagination />
    </div>
  )
}
