// src/features/detail/detailSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAnimeById } from '../api/jikan'

export const fetchAnimeDetail = createAsyncThunk(
  'detail/fetch',
  async (id: string, thunkAPI) => {
    const signal = thunkAPI.signal
    const response = await fetchAnimeById(id, signal)
    return response.data
  }
)

const detailSlice = createSlice({
  name: 'detail',
  initialState: {
    anime: null as any,
    status: 'idle',
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAnimeDetail.pending, (state) => {
      state.status = 'loading'
    })
    builder.addCase(fetchAnimeDetail.fulfilled, (state, action) => {
      state.status = 'succeeded'
      state.anime = action.payload
    })
    builder.addCase(fetchAnimeDetail.rejected, (state, action) => {
      state.status = 'failed'
      state.error = action.error.message ?? null
    })
  },
})

export default detailSlice.reducer
