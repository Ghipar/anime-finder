// src/features/search/SearchBar.tsx
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../../app/store'
import { setQuery, fetchSearchResults } from './searchSlices'

export default function SearchBar() {
  const dispatch = useDispatch<AppDispatch>()
  const [input, setInput] = useState('')

  useEffect(() => {
    const handler = setTimeout(() => {
      dispatch(setQuery(input))
      // dispatch thunk to fetch results for page 1
      dispatch(fetchSearchResults({ q: input, page: 1 }))
    }, 250)

    return () => clearTimeout(handler)
  }, [input, dispatch])

  return (
    <input
      value={input}
      onChange={e => setInput(e.target.value)}
      placeholder="Search anime..."
    />
  )
}
