import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

//action.payload on action creatorin mukana kulkeva data eli kun dispatchataan action, niin payload on se data, joka lähetetään reducerille

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    // Reducer joka äänestää anekdoottia
    voteAnecdote(state, action) {
      const updatedAnecdote = action.payload
      return state.map(anecdote =>
        anecdote.id !== updatedAnecdote.id
          ? anecdote
          : { ...anecdote, votes: anecdote.votes + 1 }
      )
    },

    // Reducer joka vaihtaa anekdootin tärkeyden tilaa
    toggleImportanceOf(state, action) {
  const updatedAnecdote = action.payload
  return state.map(anecdote =>
    anecdote.id !== updatedAnecdote.id
      ? anecdote
      : updatedAnecdote
  )
},
    // Reducer joka lisää uuden anekdootin tilaan
    appendAnecdote(state, action) {
      state.push(action.payload)
  },
  // Reducer joka korvaa kaikki anekdootit tilassa (esim. backendistä haettu lista)
  setAnecdotes(state, action) {
      return action.payload
  }
  }
})

export const { voteAnecdote, toggleImportanceOf, appendAnecdote, setAnecdotes } = anecdoteSlice.actions

// Määritellään asynkroninen action creator, joka hakee kaikki anekdootit backendistä
export const initializeAnecdotes = () => {
  return async dispatch => {
    const anecdotes = await anecdoteService.getAll()            // Haetaan kaikki anekdootit backendistä
    dispatch(setAnecdotes(anecdotes))                           // Dispatchataan setAnecdotes action, joka asettaa anekdootit tilaan
  }
}

export default anecdoteSlice.reducer