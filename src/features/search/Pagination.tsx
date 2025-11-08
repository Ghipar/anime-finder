// src/features/search/Pagination.tsx
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setPage, fetchSearchResults } from './searchSlices'

export default function Pagination() {
  const dispatch = useDispatch<any>()
  const { q, page, pagination } = useSelector((s: any) => s.search)

  const goTo = (p: number) => {
    dispatch(setPage(p))
    dispatch(fetchSearchResults({ q, page: p }))
  }

  if (!pagination) return null

  return (
    <div>
      <button onClick={() => goTo(page - 1)} disabled={page <= 1}>Prev</button>
      <span>{page}</span>
      <button onClick={() => goTo(page + 1)} disabled={!pagination.has_next_page}>Next</button>
    </div>
  )
}
