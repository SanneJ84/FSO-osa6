import { useSelector, useDispatch } from 'react-redux'
import { voteAnecdote, toggleImportanceOf } from '../reducers/anecdoteReducer'
import { showNotification } from '../reducers/notificationReducer'
import anecdoteService from '../services/anecdotes'


const AnecdoteList = () => {
  // Haetaan Reduxin dispatch-funktio
  const dispatch = useDispatch()                                      
  const anecdotes = useSelector(state => state.anecdotes)
  const filter = useSelector(state => state.filter)

  // Filtteröidään anekdootit filtterin mukaan
  const filteredAnecdotes = anecdotes.filter(anecdote =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase())
  )

  // Funktio, joka lähettää voteAnecdote actionin ja näyttää notifikaation
  const vote = async (id) => {
    const updatedAnecdote = await anecdoteService.vote(id)
    dispatch(voteAnecdote(updatedAnecdote.id))
    dispatch(showNotification(`You voted "${updatedAnecdote.content}"`, 10))    
  }

  // Funktio, joka käsittelee anekdootin tärkeyden vaihtamista
  const handleToggleImportanceOf = async (id) => {
  const updatedAnecdote = await anecdoteService.toggleImportance(id)
  dispatch(toggleImportanceOf(updatedAnecdote))
}

  return (
    <div>
      {filteredAnecdotes
        .slice()
        .sort((a, b) => b.votes - a.votes)
        .map(anecdote =>
          <div key={anecdote.id}>
            <div
              style={{ cursor: 'pointer' }}
              onClick={() => handleToggleImportanceOf(anecdote.id)}
            >
              {anecdote.content}
              <strong>{anecdote.important ? ' important' : ''}</strong>
            </div>
            <div>
              has {anecdote.votes}
              <button className='voteBtn' onClick={() => vote(anecdote.id)}>vote</button>
            </div>
          </div>
        )}
    </div>
  )
}

export default AnecdoteList
