import { useDispatch } from 'react-redux'
import { appendAnecdote } from '../reducers/anecdoteReducer'
import { showNotification } from '../reducers/notificationReducer'
import anecdoteService from '../services/anecdotes'

const AnecdoteForm = () => {
  // Haetaan Reduxin dispatch-funktio
  const dispatch = useDispatch()

  const addNewAnecdote = async (event) => {
    event.preventDefault()
    // Haetaan syötetty sisältö lomakkeesta
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    // Luodaan uusi anekdootti palvelimella
    const newAnecdote = await anecdoteService.createNew(content)
    // Lisätään uusi anekdootti Redux-tilaan
    dispatch(appendAnecdote(newAnecdote))
    // Näytetään notifikaatio anekdootin luomisesta
    dispatch(showNotification(`You created "${content}"`, 10))
  }

  return (
    <div>
      <h2>Create new</h2>
      <form onSubmit={addNewAnecdote}>
        <input className='anecdoteInput' name="anecdote" />
        <button className='createBtn' type="submit">Add</button>
      </form>
    </div>
  )
}

export default AnecdoteForm