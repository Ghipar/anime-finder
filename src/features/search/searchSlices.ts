// src/features/search/searchSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAnimeSearch } from '../../api/jikan'

export const fetchSearchResults = createAsyncThunk(
  'search/fetch',
  async ({ q, page }: { q: string; page: number }, thunkAPI) => {
    const signal = thunkAPI.signal;
    const response = await fetchAnimeSearch({ q, page }, signal);
    return response; // sesuaikan struktur
  }
)

type SearchState = {
  q: string;
  page: number;
  results: any[];
  pagination: any | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: SearchState = {
  q: '',
  page: 1,
  results: [],
  pagination: null,
  status: 'idle',
  error: null,
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action) { state.q = action.payload; state.page = 1 },
    setPage(state, action) { state.page = action.payload }
  },
  extraReducers: builder => {
    builder.addCase(fetchSearchResults.pending, (state) => { state.status = 'loading' })
    builder.addCase(fetchSearchResults.fulfilled, (state, action) => {
      state.status = 'succeeded'
      state.results = action.payload.data
      state.pagination = action.payload.pagination
    })
    builder.addCase(fetchSearchResults.rejected, (state, action) => {
      state.status = 'failed'
      state.error = action.error.message ?? null
    })
  }
})

export const { setQuery, setPage } = searchSlice.actions
export default searchSlice.reducer
